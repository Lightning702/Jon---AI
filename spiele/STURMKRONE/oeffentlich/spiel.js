var ul=class{constructor(){this.hoerer=new Map,this.offen=!1}auf(e,t){return this.hoerer.has(e)||this.hoerer.set(e,[]),this.hoerer.get(e).push(t),this}rufen(e,t){for(let n of this.hoerer.get(e)||[])n(t)}verbinden(){let e=this.w=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/spiel`);e.onopen=()=>{this.offen=!0,this.sagen({a:"hallo",token:localStorage.getItem("sturmkrone.token")}),this.rufen("verbunden")},e.onmessage=t=>{let n=JSON.parse(t.data);n.e==="token"&&localStorage.setItem("sturmkrone.token",n.token),this.rufen(n.e,n)},e.onclose=()=>{this.offen&&this.rufen("getrennt"),this.offen=!1,setTimeout(()=>this.verbinden(),1500)}}sagen(e){this.w?.readyState===1&&this.w.send(JSON.stringify(e))}};var Wp=0,Uu=1,$p=2;var Fu=1,ic=2,Vi=3,jn=0,pn=1,Pt=2,hn=0,tr=1,Qn=2,Ou=3,Bu=4,ua=5,Jn=100,Xp=101,qp=102,Yp=103,Zp=104,pr=200,sc=201,Kp=202,jp=203,Ol=204,Kr=205,wo=206,Jp=207,Eo=208,Qp=209,e0=210,t0=211,n0=212,i0=213,s0=214,rc=0,ac=1,oc=2,nr=3,lc=4,cc=5,hc=6,uc=7,fc=0,r0=1,a0=2,ps=0,o0=1,l0=2,c0=3,h0=4,u0=5,f0=6,dc=7,wu="attached",d0="detached",Hu=300,mr=301,gr=302,pc=303,mc=304,To=306,Jt=1e3,ki=1001,jr=1002,kt=1003,gc=1004;var vr=1005;var qt=1006,fa=1007;var Cn=1008;var ei=1009,Vu=1010,Gu=1011,da=1012,vc=1013,Ai=1014,yn=1015,Vt=1016,xc=1017,_c=1018,ks=1020,Wu=35902,$u=35899,Xu=1021,qu=1022,fn=1023,Jr=1026,Ns=1027,pa=1028,Ao=1029,Yu=1030,yc=1031;var bc=1033,Ro=33776,Co=33777,zo=33778,Io=33779,Mc=35840,Sc=35841,wc=35842,Ec=35843,Tc=36196,Ac=37492,Rc=37496,Cc=37808,zc=37809,Ic=37810,Pc=37811,Dc=37812,Lc=37813,kc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,Hc=37820,Vc=37821,Gc=36492,Wc=36494,$c=36495,Xc=36283,qc=36284,Yc=36285,Zc=36286;var ir=2300,sr=2301,Fl=2302,Eu=2400,Tu=2401,Au=2402,p0=2500;var Zu=0,Po=1,ma=2,m0=3200,g0=3201;var Do=0,v0=1,ms="",Xt="srgb",dn="srgb-linear",ja="linear",pt="srgb";var er=7680;var Ru=519,x0=512,_0=513,y0=514,Ku=515,b0=516,M0=517,S0=518,w0=519,Bl=35044,Lo=35048;var ko="300 es",ui=2e3,Ja=2001;var ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=1234567,Za=Math.PI/180,rr=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function Ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ka(i,e,t){return(1-t)*i+t*e}function Og(i,e,t,n){return Ka(i,e,1-Math.exp(-t*n))}function Bg(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function Hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wg(i,e){return i+Math.random()*(e-i)}function $g(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(sp=i);let e=sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qg(i){return i*Za}function Yg(i){return i*rr}function Zg(i){return(i&i-1)===0&&i!==0}function Kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ju={DEG2RAD:Za,RAD2DEG:rr,generateUUID:wi,clamp:et,euclideanModulo:ju,mapLinear:Ug,inverseLerp:Fg,lerp:Ka,damp:Og,pingpong:Bg,smoothstep:Hg,smootherstep:Vg,randInt:Gg,randFloat:Wg,randFloatSpread:$g,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:Kg,floorPowerOfTwo:jg,setQuaternionFromProperEuler:Jg,normalize:dt,denormalize:Si},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,p*y);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b}let x=o*y;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zh=new P,rp=new Nt,Ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],v=s[4],x=s[7],b=s[2],M=s[5],T=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*m+o*v+l*M,r[6]=a*p+o*x+l*T,r[1]=c*_+h*y+u*b,r[4]=c*m+h*v+u*M,r[7]=c*p+h*x+u*T,r[2]=f*_+d*y+g*b,r[5]=f*m+d*v+g*M,r[8]=f*p+d*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Ke;function Qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){let i=Qr("canvas");return i.style.display="block",i}var ap={};function ea(i){i in ap||(ap[i]=!0,console.warn(i))}function T0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var op=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:ja,toXYZ:op,fromXYZ:lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:op,fromXYZ:lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var Qe=Qg();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=Qr("canvas")),kr.width=e.width,kr.height=e.height;let s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ev=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jh(s[a].image)):r.push(jh(s[a]))}else r=jh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tv=0,Jh=new P,tn=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=qt,a=Cn,o=fn,l=ei,c=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=wi(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Hu;tn.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(d+1)/2,b=(p+1)/2,M=(h+f)/4,T=(u+_)/4,R=(g+m)/4;return v>x&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=T/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new tn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lt=class extends Vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qa=class extends lt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new na(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},eo=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},to=class extends lt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new eo(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},un=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),dl.subVectors(this.max,Ba),Nr.subVectors(e.a,Ba),Ur.subVectors(e.b,Ba),Fr.subVectors(e.c,Ba),Ms.subVectors(Ur,Nr),Ss.subVectors(Fr,Ur),Ys.subVectors(Nr,Fr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Ys.z,Ys.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Ys.z,0,-Ys.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Ys.y,Ys.x,0];return!Qh(t,Nr,Ur,Fr,dl)||(t=[1,0,0,0,1,0,0,0,1],!Qh(t,Nr,Ur,Fr,dl))?!1:(pl.crossVectors(Ms,Ss),t=[pl.x,pl.y,pl.z],Qh(t,Nr,Ur,Fr,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new P,new P,new P,new P,new P,new P,new P,new P],yi=new P,fl=new un,Nr=new P,Ur=new P,Fr=new P,Ms=new P,Ss=new P,Ys=new P,Ba=new P,dl=new P,pl=new P,Zs=new P;function Qh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nv=new un,Ha=new P,eu=new P,jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(eu)),this.expandByPoint(Ha.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ns=new P,tu=new P,ml=new P,ws=new P,nu=new P,gl=new P,iu=new P,Cs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tu.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=ws.dot(this.direction),l=-ws.dot(ml),c=ws.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tu).addScaledVector(ml,f),d}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,r){nu.subVectors(t,e),gl.subVectors(n,e),iu.crossVectors(nu,gl);let a=this.direction.dot(iu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ws.subVectors(this.origin,e);let l=o*this.direction.dot(gl.crossVectors(ws,gl));if(l<0)return null;let c=o*this.direction.dot(nu.cross(ws));if(c<0||l+c>a)return null;let h=-o*ws.dot(iu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),a=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iv,e,sv)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Es.crossVectors(n,Zn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Es.crossVectors(n,Zn)),Es.normalize(),vl.crossVectors(Zn,Es),s[0]=Es.x,s[4]=vl.x,s[8]=Zn.x,s[1]=Es.y,s[5]=vl.y,s[9]=Zn.y,s[2]=Es.z,s[6]=vl.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],x=n[11],b=n[15],M=s[0],T=s[4],R=s[8],S=s[12],w=s[1],z=s[5],D=s[9],N=s[13],I=s[2],F=s[6],B=s[10],J=s[14],W=s[3],j=s[7],ae=s[11],he=s[15];return r[0]=a*M+o*w+l*I+c*W,r[4]=a*T+o*z+l*F+c*j,r[8]=a*R+o*D+l*B+c*ae,r[12]=a*S+o*N+l*J+c*he,r[1]=h*M+u*w+f*I+d*W,r[5]=h*T+u*z+f*F+d*j,r[9]=h*R+u*D+f*B+d*ae,r[13]=h*S+u*N+f*J+d*he,r[2]=g*M+_*w+m*I+p*W,r[6]=g*T+_*z+m*F+p*j,r[10]=g*R+_*D+m*B+p*ae,r[14]=g*S+_*N+m*J+p*he,r[3]=y*M+v*w+x*I+b*W,r[7]=y*T+v*z+x*F+b*j,r[11]=y*R+v*D+x*B+b*ae,r[15]=y*S+v*N+x*J+b*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,v=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*_*c-g*u*c+g*o*d-a*_*d-h*o*p+a*u*p,b=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,M=t*y+n*v+s*x+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=y*T,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*T,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*T,e[4]=v*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*T,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*T,e[8]=x*T,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*T,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*T,e[12]=b*T,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*T,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,y=l*c,v=l*h,x=l*u,b=n.x,M=n.y,T=n.z;return s[0]=(1-(_+p))*b,s[1]=(d+x)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(d-x)*M,s[5]=(1-(f+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*T,s[9]=(m-y)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),o=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let c=1/r,h=1/a,u=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ui)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ja)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ui)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ja)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new P,bi=new Ae,iv=new P(0,0,0),sv=new P(1,1,1),Es=new P,vl=new P,Zn=new P,cp=new Ae,hp=new Nt,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hp.setFromEuler(this),this.setFromQuaternion(hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rv=0,up=new P,Br=new Nt,is=new Ae,xl=new P,Va=new P,av=new P,ov=new Nt,fp=new P(1,0,0),dp=new P(0,1,0),pp=new P(0,0,1),mp={type:"added"},lv={type:"removed"},Hr={type:"childadded",child:null},su={type:"childremoved",child:null},At=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Bn,n=new Nt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ke}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return up.copy(e).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xl.copy(e):xl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Va,xl,this.up):is.lookAt(xl,Va,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(is),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lv),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,av),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new P(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new P,ss=new P,ru=new P,rs=new P,Vr=new P,Gr=new P,gp=new P,au=new P,ou=new P,lu=new P,cu=new $e,hu=new $e,uu=new $e,Rs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),ss.subVectors(n,t),ru.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(ss),l=Mi.dot(ru),c=ss.dot(ss),h=ss.dot(ru),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,n),uu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(hu,r.y),a.addScaledVector(uu,r.z),a}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),ss.subVectors(e,t),Mi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,n),Gr.subVectors(r,n),au.subVectors(e,n);let l=Vr.dot(au),c=Gr.dot(au);if(l<=0&&c<=0)return t.copy(n);ou.subVectors(e,s);let h=Vr.dot(ou),u=Gr.dot(ou);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Vr,a);lu.subVectors(e,r);let d=Vr.dot(lu),g=Gr.dot(lu);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Gr,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gp.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(gp,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(Vr,a).addScaledVector(Gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},_l={h:0,s:0,l:0};function fu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=ju(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fu(a,r,e+1/3),this.g=fu(a,r,e),this.b=fu(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=A0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Qe.workingToColorSpace(xn.copy(this),e),Math.round(et(xn.r*255,0,255))*65536+Math.round(et(xn.g*255,0,255))*256+Math.round(et(xn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Xt){Qe.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(_l);let n=Ka(Ts.h,_l.h,t),s=Ka(Ts.s,_l.s,t),r=Ka(Ts.l,_l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ce;ce.NAMES=A0;var cv=0,bn=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=tr,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Kr,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new P,yl=new be,hv=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bl&&(e.usage=this.usage),e}};var no=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},uv=0,ci=new Ae,du=new At,Wr=new P,Kn=new un,Ga=new un,ln=new P,at=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ga.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Kn.min,Ga.min),Kn.expandByPoint(ln),ln.addVectors(Kn.max,Ga.max),Kn.expandByPoint(ln)):(Kn.expandByPoint(Ga.min),Kn.expandByPoint(Ga.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(e,c),ln.add(Wr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,f=new be,d=new be,g=new be,_=new P,m=new P;function p(R,S,w){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let z=1/(d.x*g.y-g.x*d.y);isFinite(z)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(z),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(z),o[R].add(_),o[S].add(_),o[w].add(_),l[R].add(m),l[S].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){let w=y[R],z=w.start,D=w.count;for(let N=z,I=z+D;N<I;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new P,x=new P,b=new P,M=new P;function T(R){b.fromBufferAttribute(s,R),M.copy(b);let S=o[R];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),x.crossVectors(M,S);let z=x.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,z)}for(let R=0,S=y.length;R<S;++R){let w=y[R],z=w.start,D=w.count;for(let N=z,I=z+D;N<I;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new mt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vp=new Ae,Ks=new Cs,bl=new jt,xp=new P,Ml=new P,Sl=new P,wl=new P,pu=new P,El=new P,_p=new P,Tl=new P,ve=class extends At{constructor(e=new at,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(pu.fromBufferAttribute(u,e),a?El.addScaledVector(pu,h):El.addScaledVector(pu.sub(t),h))}t.add(El)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(bl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(bl,xp)===null||Ks.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(vp.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(vp),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,b=v;x<b;x+=3){let M=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);s=Al(this,p,e,n,c,h,u,M,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Al(this,a,e,n,c,h,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,b=v;x<b;x+=3){let M=x,T=x+1,R=x+2;s=Al(this,p,e,n,c,h,u,M,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,v=m+1,x=m+2;s=Al(this,a,e,n,c,h,u,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fv(i,e,t,n,s,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===jn,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:i}}function Al(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ml),i.getVertexPosition(l,Sl),i.getVertexPosition(c,wl);let h=fv(i,e,t,n,Ml,Sl,wl,_p);if(h){let u=new P;Rs.getBarycoord(_p,Ml,Sl,wl,u),s&&(h.uv=Rs.getInterpolatedAttribute(s,o,l,c,u,new be)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.normal=Rs.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Rs.getNormal(Ml,Sl,wl,f.normal),h.face=f,h.barycoord=u}return h}var zs=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function g(_,m,p,y,v,x,b,M,T,R,S){let w=x/T,z=b/R,D=x/2,N=b/2,I=M/2,F=T+1,B=R+1,J=0,W=0,j=new P;for(let ae=0;ae<B;ae++){let he=ae*z-N;for(let te=0;te<F;te++){let Pe=te*w-D;j[_]=Pe*y,j[m]=he*v,j[p]=I,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=M>0?1:-1,h.push(j.x,j.y,j.z),u.push(te/T),u.push(1-ae/R),J+=1}}for(let ae=0;ae<R;ae++)for(let he=0;he<T;he++){let te=f+he+F*ae,Pe=f+he+F*(ae+1),Ze=f+(he+1)+F*(ae+1),ke=f+(he+1)+F*ae;l.push(te,Pe,ke),l.push(Pe,Ze,ke),W+=6}o.addGroup(d,W,S),d+=W,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function dv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var zn={clone:xr,merge:Mn},pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pv,this.fragmentShader=mv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=dv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},so=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new P,yp=new be,bp=new be,It=class extends so{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,yp,bp),t.subVectors(bp,yp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Xr=1,Gl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It($r,Xr,e,t);s.layers=this.layers,this.add(s);let r=new It($r,Xr,e,t);r.layers=this.layers,this.add(r);let a=new It($r,Xr,e,t);a.layers=this.layers,this.add(a);let o=new It($r,Xr,e,t);o.layers=this.layers,this.add(o);let l=new It($r,Xr,e,t);l.layers=this.layers,this.add(l);let c=new It($r,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends tn{constructor(e=[],t=mr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:hn});r.uniforms.tEquirect.value=t;let a=new ve(s,r),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=qt),new Gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ht=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},gv={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ao=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ei=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new P,aa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Mp=new P,Sp=new $e,wp=new $e,vv=new P,Ep=new Ae,Rl=new P,mu=new jt,Tp=new Ae,gu=new Cs,ar=class extends ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mu.copy(this.boundingSphere),mu.applyMatrix4(s),e.ray.intersectsSphere(mu)!==!1&&(Tp.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Tp),!(this.boundingBox!==null&&gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===d0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sp.fromBufferAttribute(s.attributes.skinIndex,e),wp.fromBufferAttribute(s.attributes.skinWeight,e),Mp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=wp.getComponent(r);if(a!==0){let o=Sp.getComponent(r);Ep.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(vv.copy(Mp).applyMatrix4(Ep),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Is=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rn=class extends tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,h=kt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ap=new Ae,xv=new Ae,or=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:xv;Ap.multiplyMatrices(o,t[r]),Ap.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Rn(t,e,e,fn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Is),this.bones.push(a),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Hn=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new Ae,Rp=new Ae,Cl=[],Cp=new un,_v=new Ae,Wa=new ve,$a=new jt,Ps=class extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_v)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Cp.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),$a.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union($a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(n),e.ray.intersectsSphere($a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Rp.multiplyMatrices(n,qr),Wa.matrixWorld=Rp,Wa.raycast(e,Cl);for(let a=0,o=Cl.length;a<o;a++){let l=Cl[a];l.instanceId=r,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,pa,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vu=new P,yv=new P,bv=new Ke,hi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vu.subVectors(n,t).cross(yv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bv.getNormalMatrix(e),s=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new jt,Mv=new be(.5,.5),zl=new P,Ds=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],v=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,p-g,b-y).normalize(),s[1].setComponents(c+a,d+h,p+g,b+y).normalize(),s[2].setComponents(c+o,d+u,p+_,b+v).normalize(),s[3].setComponents(c-o,d-u,p-_,b-v).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,p-m,b-x).normalize();else if(s[4].setComponents(c-l,d-f,p-m,b-x).normalize(),t===ui)s[5].setComponents(c+l,d+f,p+m,b+x).normalize();else if(t===Ja)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=Mv.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zl.x=s.normal.x>0?e.max.x:e.min.x,zl.y=s.normal.y>0?e.max.y:e.min.y,zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=new Ae,Li=new Ds,$l=class i{constructor(){this.coordinateSystem=ui}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Di.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Di,s.coordinateSystem,s.reversedDepth),Li.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Di.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Di,s.coordinateSystem,s.reversedDepth),Li.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Di.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Di,s.coordinateSystem,s.reversedDepth),Li.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Di.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Di,s.coordinateSystem,s.reversedDepth),Li.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Di.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Di,s.coordinateSystem,s.reversedDepth),Li.containsPoint(e))return!0}return!1}clone(){return new i}};function xu(i,e){return i-e}function Sv(i,e){return i.z-e.z}function wv(i,e){return e.z-i.z}var Cu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},On=new Ae,Ev=new ce(1,1,1),zp=new Ds,Tv=new $l,Il=new un,Js=new jt,Xa=new P,Ip=new P,Av=new P,_u=new Cu,_n=new ve,Pl=[];function Rv(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Qs(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var oo=class extends ve{constructor(e,t,n=t*2,s){super(new at,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Rn(t,e,e,fn,yn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Rn(t,e,e,Ao,Ai);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Rn(t,e,e,fn,yn);n.colorSpace=Qe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new mt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new mt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingBoxAt(r,Il).applyMatrix4(On),e.union(Il)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingSphereAt(r,Js).applyMatrix4(On),e.union(Js)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(xu),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;On.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Ev.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(xu),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Rv(u,f,l);let d=u.itemSize;for(let g=u.count,_=c;g<_;g++){let m=l+g;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,g=d.array,_=e-u;for(let m=h;m<h+f;m++)g[m]=g[m]+_;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let g=f[d],{array:_,itemSize:m}=g;_.copyWithin(e*m,h*m,(h+u)*m),g.addUpdateRange(e*m,u*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new un,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Xa.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new jt;this.getBoundingBoxAt(e,Il),Il.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Xa.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Xa))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(xu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Qs(this._multiDrawCounts,s),Qs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Qs(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Qs(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Qs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new at,this._initializeGeometry(r));let a=this.geometry;r.index&&Qs(r.index.array,a.index.array);for(let o in r.attributes)Qs(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;_n.material=this.material,_n.geometry.index=a.index,_n.geometry.attributes=a.attributes,_n.geometry.boundingBox===null&&(_n.geometry.boundingBox=new un),_n.geometry.boundingSphere===null&&(_n.geometry.boundingSphere=new jt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];_n.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,_n.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,_n.geometry.boundingBox),this.getBoundingSphereAt(c,_n.geometry.boundingSphere),_n.raycast(e,Pl);for(let u=0,f=Pl.length;u<f;u++){let d=Pl[u];d.object=this,d.batchId=o,t.push(d)}Pl.length=0}_n.material=null,_n.geometry.index=null,_n.geometry.attributes={},_n.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=s.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data,_=n.isArrayCamera?Tv:zp;f&&!n.isArrayCamera&&(On.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),zp.setFromProjectionMatrix(On,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){On.copy(this.matrixWorld).invert(),Xa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(On),Ip.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(On);for(let v=0,x=l.length;v<x;v++)if(l[v].visible&&l[v].active){let b=l[v].geometryIndex;this.getMatrixAt(v,On),this.getBoundingSphereAt(b,Js).applyMatrix4(On);let M=!1;if(f&&(M=!_.intersectsSphere(Js,n)),!M){let T=u[b],R=Av.subVectors(Js.center,Xa).dot(Ip);_u.push(T.start,T.count,R,v)}}let p=_u.list,y=this.customSort;y===null?p.sort(r.transparent?wv:Sv):y.call(this,p,n);for(let v=0,x=p.length;v<x;v++){let b=p[v];c[m]=b.start*o,h[m]=b.count,g[m]=b.index,m++}_u.reset()}else for(let p=0,y=l.length;p<y;p++)if(l[p].visible&&l[p].active){let v=l[p].geometryIndex,x=!1;if(f&&(this.getMatrixAt(p,On),this.getBoundingSphereAt(v,Js).applyMatrix4(On),x=!_.intersectsSphere(Js,n)),!x){let b=u[v];c[m]=b.start*o,h[m]=b.count,g[m]=p,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,a){this.onBeforeRender(e,null,s,r,a)}},Ls=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xl=new P,ql=new P,Pp=new Ae,qa=new Cs,Dl=new jt,yu=new P,Dp=new P,lr=class extends At{constructor(e=new at,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xl.distanceTo(ql);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Pp.copy(s).invert(),qa.copy(e.ray).applyMatrix4(Pp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),y=h.getX(_+1),v=Ll(this,e,qa,l,p,y,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=Ll(this,e,qa,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){let p=Ll(this,e,qa,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ll(this,e,qa,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ll(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Xl.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment(Xl,ql,yu,Dp)>n)return;yu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yu);if(!(c<e.near||c>e.far))return{distance:c,point:Dp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lp=new P,kp=new P,cr=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lp.fromBufferAttribute(t,s),kp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lp.distanceTo(kp);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lo=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oa=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new Ae,zu=new Cs,kl=new jt,Nl=new P,co=class extends At{constructor(e=new at,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;Np.copy(s).invert(),zu.copy(e.ray).applyMatrix4(Np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Nl.fromBufferAttribute(u,m),Up(Nl,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)Nl.fromBufferAttribute(u,g),Up(Nl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Up(i,e,t,n,s,r,a){let o=zu.distanceSqToPoint(i);if(o<t){let l=new P;zu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends tn{constructor(e,t,n=Ai,s,r,a,o=kt,l=kt,c,h=Jr,u=1){if(h!==Jr&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ho=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var hr=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fi=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function y(){let x=new P,b=new P,M=0,T=(t-e)/n;for(let R=0;R<=r;R++){let S=[],w=R/r,z=w*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,I=N*l+o,F=Math.sin(I),B=Math.cos(I);b.x=z*F,b.y=-w*n+m,b.z=z*B,u.push(b.x,b.y,b.z),x.set(F,T,B).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-w),S.push(g++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let w=_[S][R],z=_[S+1][R],D=_[S+1][R+1],N=_[S][R+1];(e>0||S!==0)&&(h.push(w,z,N),M+=3),(t>0||S!==r-1)&&(h.push(z,D,N),M+=3)}c.addGroup(p,M,0),p+=M}function v(x){let b=g,M=new be,T=new P,R=0,S=x===!0?e:t,w=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let z=g;for(let D=0;D<=s;D++){let I=D/s*l+o,F=Math.cos(I),B=Math.sin(I);T.x=S*B,T.y=m*w,T.z=S*F,u.push(T.x,T.y,T.z),f.push(0,w,0),M.x=F*.5+.5,M.y=B*.5*w+.5,d.push(M.x,M.y),g++}for(let D=0;D<s;D++){let N=b+D,I=z+D;x===!0?h.push(I,I+1,N):h.push(I+1,I,N),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uo=class i extends fi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,x=y+c*(p+1),b=y+1+c*(p+1),M=y+1+c*p;d.push(v,x,M),d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fo=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(M+x,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],x=h[p][y],b=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&d.push(v,x,M),(p!==n-1||l<Math.PI)&&d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var po=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cn=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gn=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mo=class extends bn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ca=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yl=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zl=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ul(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function R0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,o=2*t-n;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,l=2*n-t;break;case Au:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+y*a[c+b]+v*a[l+b]+x*a[u+b];return r}},jl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Jl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ul(t,this.TimeBufferType),this.values=Ul(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ul(e.times,Array),values:Ul(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=sr;var us=class extends Wn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ir;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="color";var Ui=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ui.prototype.ValueTypeName="number";var Ql=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Nt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Wn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ir;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var vo=class{constructor(e="",t=-1,n=[],s=p0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Pv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=zv(l);l=Fp(l,1,h),c=Fp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ui(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];R0(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];m.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new Ui(".morphTargetInfluence["+_+"]",m,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Oi,d+".position",f,"pos",s),n(Fi,d+".quaternion",f,"rot",s),n(Oi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Iv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return go;case"quaternion":return Fi;case"bool":case"boolean":return us;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Iv(i.type);if(i.times===void 0){let t=[],n=[];R0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ec=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},C0=new ec,Bi=class{constructor(e){this.manager=e!==void 0?e:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},Iu=class extends Error{constructor(e,t){super(e),this.response=t}},ha=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=as[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let M=0,T=h.length;M<T;M++){let R=h[M];R.onProgress&&R.onProgress(b)}p.enqueue(x),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ni.add(`file:${e}`,c);let h=as[e];delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),c;delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yr=new WeakMap,tc=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Yr.get(a);u===void 0&&(u=[],Yr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Qr("img");function l(){h(),t&&t(this);let u=Yr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Yr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ni.remove(`image:${e}`);let f=Yr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var xo=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,a=new tc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ur=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_o=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bu=new Ae,Op=new P,Bp=new P,yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pu=class extends yo{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bo=class extends ur{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hp=new Ae,Ya=new P,Mu=new P,Du=class extends yo{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ya.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ya),Mu.copy(n.position),Mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mu),n.updateMatrixWorld(),s.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Hp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hp,n.coordinateSystem,n.reversedDepth)}},fr=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ti=class extends so{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends yo{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},dr=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Su=new WeakMap,Mo=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Su.has(a)===!0)s&&s(Su.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Su.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nc=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tf="\\[\\]\\.:\\/",Dv=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",Lv="[^"+tf.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",nf),Nv=/(WCOD+)?/.source.replace("WCOD",Lv),Uv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),Fv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),Ov=new RegExp("^"+kv+Nv+Uv+Fv+"$"),Bv=["material","materials","bones","map"],ku=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dv,"")}static parseTrackName(e){let t=Ov.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ku;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);var Vp=new Ae,So=class{constructor(e,t,n=0,s=1/0){this.ray=new Cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vp),this}intersectObject(e,t=!0,n=[]){return Nu(e,this,n,t),n.sort(Gp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,n,t);return n.sort(Gp),n}};function Gp(i,e){return i.distance-e.distance}function Nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nu(r[a],e,t,!0)}}function sf(i,e,t,n){let s=Hv(n);switch(t){case Xu:return i*e;case pa:return i*e/s.components*s.byteLength;case Ao:return i*e/s.components*s.byteLength;case Yu:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case qu:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case bc:return i*e*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Ec:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Wc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hv(i){switch(i){case ei:case Vu:return{byteLength:1,components:1};case da:case Gu:case Vt:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case Ai:case vc:case yn:return{byteLength:4,components:1};case Wu:case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Q0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gv(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$v=`#ifdef USE_ALPHAHASH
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
#endif`,Xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kv=`#ifdef USE_AOMAP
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
#endif`,jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jv=`#ifdef USE_BATCHING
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
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dx=`#define PI 3.141592653589793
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Vx=`struct PhysicalMaterial {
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
}`,Gx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R1=`float getShadowMask() {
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
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W1=`uniform sampler2D t2D;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,J1=`#define DISTANCE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,o_=`#define MATCAP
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
}`,l_=`#define MATCAP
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
}`,c_=`#define NORMAL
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
}`,h_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,f_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,p_=`#define STANDARD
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
}`,m_=`#define TOON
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
}`,g_=`#define TOON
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
}`,v_=`uniform float size;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,M_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Wv,alphahash_pars_fragment:$v,alphamap_fragment:Xv,alphamap_pars_fragment:qv,alphatest_fragment:Yv,alphatest_pars_fragment:Zv,aomap_fragment:Kv,aomap_pars_fragment:jv,batching_pars_vertex:Jv,batching_vertex:Qv,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:fx,common:dx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:vx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:yx,colorspace_pars_fragment:bx,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Nx,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:zx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Px,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Lx,lights_pars_begin:kx,lights_toon_fragment:Ux,lights_toon_pars_fragment:Fx,lights_phong_fragment:Ox,lights_phong_pars_fragment:Bx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:$x,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Zx,map_fragment:Kx,map_pars_fragment:jx,map_particle_fragment:Jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:e1,metalnessmap_pars_fragment:t1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:s1,morphtarget_pars_vertex:r1,morphtarget_vertex:a1,normal_fragment_begin:o1,normal_fragment_maps:l1,normal_pars_fragment:c1,normal_pars_vertex:h1,normal_vertex:u1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:v1,packing:x1,premultiplied_alpha_fragment:_1,project_vertex:y1,dithering_fragment:b1,dithering_pars_fragment:M1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:w1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:T1,shadowmap_vertex:A1,shadowmask_pars_fragment:R1,skinbase_vertex:C1,skinning_pars_vertex:z1,skinning_vertex:I1,skinnormal_vertex:P1,specularmap_fragment:D1,specularmap_pars_fragment:L1,tonemapping_fragment:k1,tonemapping_pars_fragment:N1,transmission_fragment:U1,transmission_pars_fragment:F1,uv_pars_fragment:O1,uv_pars_vertex:B1,uv_vertex:H1,worldpos_vertex:V1,background_vert:G1,background_frag:W1,backgroundCube_vert:$1,backgroundCube_frag:X1,cube_vert:q1,cube_frag:Y1,depth_vert:Z1,depth_frag:K1,distanceRGBA_vert:j1,distanceRGBA_frag:J1,equirect_vert:Q1,equirect_frag:e_,linedashed_vert:t_,linedashed_frag:n_,meshbasic_vert:i_,meshbasic_frag:s_,meshlambert_vert:r_,meshlambert_frag:a_,meshmatcap_vert:o_,meshmatcap_frag:l_,meshnormal_vert:c_,meshnormal_frag:h_,meshphong_vert:u_,meshphong_frag:f_,meshphysical_vert:d_,meshphysical_frag:p_,meshtoon_vert:m_,meshtoon_frag:g_,points_vert:v_,points_frag:x_,shadow_vert:__,shadow_frag:y_,sprite_vert:b_,sprite_frag:M_},fe={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Gi={basic:{uniforms:Mn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Mn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ce(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Mn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Mn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Mn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ce(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Mn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Mn([fe.points,fe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Mn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Mn([fe.common,fe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Mn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Mn([fe.sprite,fe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Mn([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Mn([fe.lights,fe.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Gi.physical={uniforms:Mn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Kc={r:0,b:0,g:0},_r=new Bn,S_=new Ae;function w_(i,e,t,n,s,r,a){let o=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,b=g(v);b===null?p(o,l):b&&b.isColor&&(p(b,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===To)?(h===void 0&&(h=new ve(new zs(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:xr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_r.copy(x.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S_.makeRotationFromEuler(_r)),h.material.toneMapped=Qe.getTransfer(b.colorSpace)!==pt,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ve(new Vn(2,2),new st({name:"BackgroundMaterial",uniforms:xr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(Kc,ef(i)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:_,addToRenderList:m,dispose:y}}function E_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,z,D,N,I){let F=!1,B=u(N,D,z);r!==B&&(r=B,c(r.object)),F=d(w,N,D,I),F&&g(w,N,D,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(w,z,D,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,z,D){let N=D.wireframe===!0,I=n[w.id];I===void 0&&(I={},n[w.id]=I);let F=I[z.id];F===void 0&&(F={},I[z.id]=F);let B=F[N];return B===void 0&&(B=f(l()),F[N]=B),B}function f(w){let z=[],D=[],N=[];for(let I=0;I<t;I++)z[I]=0,D[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,z,D,N){let I=r.attributes,F=z.attributes,B=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let ae=I[W],he=F[W];if(he===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),ae===void 0||ae.attribute!==he||he&&ae.data!==he.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(w,z,D,N){let I={},F=z.attributes,B=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let ae=F[W];ae===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ae=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ae=w.instanceColor));let he={};he.attribute=ae,ae&&ae.data&&(he.data=ae.data),I[W]=he,B++}r.attributes=I,r.attributesNum=B,r.index=N}function _(){let w=r.newAttributes;for(let z=0,D=w.length;z<D;z++)w[z]=0}function m(w){p(w,0)}function p(w,z){let D=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;D[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),I[w]!==z&&(i.vertexAttribDivisor(w,z),I[w]=z)}function y(){let w=r.newAttributes,z=r.enabledAttributes;for(let D=0,N=z.length;D<N;D++)z[D]!==w[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function v(w,z,D,N,I,F,B){B===!0?i.vertexAttribIPointer(w,z,D,I,F):i.vertexAttribPointer(w,z,D,N,I,F)}function x(w,z,D,N){_();let I=N.attributes,F=D.getAttributes(),B=z.defaultAttributeValues;for(let J in F){let W=F[J];if(W.location>=0){let j=I[J];if(j===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){let ae=j.normalized,he=j.itemSize,te=e.get(j);if(te===void 0)continue;let Pe=te.buffer,Ze=te.type,ke=te.bytesPerElement,Y=Ze===i.INT||Ze===i.UNSIGNED_INT||j.gpuType===vc;if(j.isInterleavedBufferAttribute){let $=j.data,ne=$.stride,ge=j.offset;if($.isInstancedInterleavedBuffer){for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe,$.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pe=0;pe<W.locationSize;pe++)m(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let pe=0;pe<W.locationSize;pe++)v(W.location+pe,he/W.locationSize,Ze,ae,ne*ke,(ge+he/W.locationSize*pe)*ke,Y)}else{if(j.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)p(W.location+$,j.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<W.locationSize;$++)m(W.location+$);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let $=0;$<W.locationSize;$++)v(W.location+$,he/W.locationSize,Ze,ae,he*ke,he/W.locationSize*$*ke,Y)}}else if(B!==void 0){let ae=B[J];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}y()}function b(){R();for(let w in n){let z=n[w];for(let D in z){let N=z[D];for(let I in N)h(N[I].object),delete N[I];delete z[D]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let z=n[w.id];for(let D in z){let N=z[D];for(let I in N)h(N[I].object),delete N[I];delete z[D]}delete n[w.id]}function T(w){for(let z in n){let D=n[z];if(D[w.id]===void 0)continue;let N=D[w.id];for(let I in N)h(N[I].object),delete N[I];delete D[w.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function T_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ei&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function R_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,x=p.clippingState||null;l.value=x,x=h(g,f,v,d);for(let b=0;b!==v;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function C_(i){let e=new WeakMap;function t(a,o){return o===pc?a.mapping=mr:o===mc&&(a.mapping=gr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Wl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var va=4,z0=[.125,.215,.35,.446,.526,.582],Mr=20,rf=new Ti,I0=new ce,af=null,of=0,lf=0,cf=!1,br=(1+Math.sqrt(5))/2,ga=1/br,P0=[new P(-br,ga,0),new P(br,ga,0),new P(-ga,0,br),new P(ga,0,br),new P(0,br,-ga),new P(0,br,ga),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],z_=new P,_a=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=z_}=r;af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(af,of,lf),this._renderer.xr.enabled=cf,e.scissorTest=!1,jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),af=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Vt,format:fn,colorSpace:dn,depthBuffer:!1},s=D0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=D0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I_(r)),this._blurMaterial=P_(r,e,t)}return s}_compileMaterial(e){let t=new ve(this._lodPlanes[0],e);this._renderer.compile(t,rf)}_sceneToCubeUV(e,t,n,s,r){let l=new It(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(I0),u.toneMapping=ps,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Ut({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new ve(new zs,_),p=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,p=!0):(_.color.copy(I0),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;jc(s,x*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===mr||e.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;jc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,rf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=P0[(s-r-1)%P0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ve(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Mr-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Mr;m>Mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);let p=[],y=0;for(let T=0;T<Mr;++T){let R=T/_,S=Math.exp(-R*R/2);p.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[s],b=3*x*(s>v-va?s-v+va:0),M=4*(this._cubeSize-x);jc(t,b,M,3*x,2*x),l.setRenderTarget(t),l.render(u,rf)}};function I_(i){let e=[],t=[],n=[],s=i,r=i-va+1+z0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-va?l=z0[a-i+va-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),v=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,R=M>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(S,_*g*M),v.set(f,m*g*M);let w=[M,M,M,M,M,M];x.set(w,p*g*M)}let b=new at;b.setAttribute("position",new mt(y,_)),b.setAttribute("uv",new mt(v,m)),b.setAttribute("faceIndex",new mt(x,p)),e.push(b),s>va&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function D0(i,e,t){let n=new lt(i,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function P_(i,e,t){let n=new Float32Array(Mr),s=new P(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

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
		`,blending:hn,depthTest:!1,depthWrite:!1})}function L0(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:hn,depthTest:!1,depthWrite:!1})}function k0(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function D_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===pc||l===mc,h=l===mr||l===gr;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new _a(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new _a(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function L_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ea("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){let b=y[v+0],M=y[v+1],T=y[v+2];f.push(b,M,M,T,T,b)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let b=v+0,M=v+1,T=v+2;f.push(b,M,M,T,T,b)}}else return;let m=new(Qu(f)?io:no)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function N_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,e,t){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*u),T=new na(M,x,b,u);T.type=yn,T.needsUpdate=!0;let R=v*4;for(let w=0;w<u;w++){let z=m[w],D=p[w],N=y[w],I=x*b*4*w;for(let F=0;F<z.count;F++){let B=F*R;d===!0&&(s.fromBufferAttribute(z,F),M[I+B+0]=s.x,M[I+B+1]=s.y,M[I+B+2]=s.z,M[I+B+3]=0),g===!0&&(s.fromBufferAttribute(D,F),M[I+B+4]=s.x,M[I+B+5]=s.y,M[I+B+6]=s.z,M[I+B+7]=0),_===!0&&(s.fromBufferAttribute(N,F),M[I+B+8]=s.x,M[I+B+9]=s.y,M[I+B+10]=s.z,M[I+B+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new be(x,b)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var em=new tn,N0=new cs(1,1),tm=new na,nm=new eo,im=new ro,U0=[],F0=[],O0=new Float32Array(16),B0=new Float32Array(9),H0=new Float32Array(4);function ya(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=U0[s];if(r===void 0&&(r=new Float32Array(s),U0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=F0[e];t===void 0&&(t=new Int32Array(e),F0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;H0.set(n),i.uniformMatrix2fv(this.addr,!1,H0),sn(t,n)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),sn(t,n)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),sn(t,n)}}function q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function j_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(N0.compareFunction=Ku,r=N0):r=em,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nm,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||im,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tm,s)}function ry(i){switch(i){case 5126:return B_;case 35664:return H_;case 35665:return V_;case 35666:return G_;case 35674:return W_;case 35675:return $_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return j_;case 36294:return J_;case 36295:return Q_;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(i,e){i.uniform1fv(this.addr,e)}function oy(i,e){let t=ya(e,this.size,2);i.uniform2fv(this.addr,t)}function ly(i,e){let t=ya(e,this.size,3);i.uniform3fv(this.addr,t)}function cy(i,e){let t=ya(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=ya(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=ya(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fy(i,e){let t=ya(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function vy(i,e){i.uniform1uiv(this.addr,e)}function xy(i,e){i.uniform2uiv(this.addr,e)}function _y(i,e){i.uniform3uiv(this.addr,e)}function yy(i,e){i.uniform4uiv(this.addr,e)}function by(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||em,r[a])}function My(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nm,r[a])}function Sy(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||im,r[a])}function wy(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tm,r[a])}function Ey(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return xy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function V0(i,e){i.seq.push(e),i.map[e.id]=e}function Ty(i,e,t){let n=i.name,s=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),a=hf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){V0(t,c===void 0?new uf(o,i,e):new ff(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new df(o),V0(t,u)),t=u}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ty(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function G0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ay=37297,Ry=0;function Cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var W0=new Ke;function zy(i){Qe._getMatrix(W0,Qe.workingColorSpace,i);let e=`mat3( ${W0.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case ja:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(e),o)}else return r}function Iy(i,e){let t=zy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Py(i,e){let t;switch(e){case o0:t="Linear";break;case l0:t="Reinhard";break;case c0:t="Cineon";break;case h0:t="ACESFilmic";break;case f0:t="AgX";break;case dc:t="Neutral";break;case u0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new P;function Dy(){Qe.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ny(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function No(i){return i!==""}function X0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(Uy,Oy)}var Fy=new Map;function Oy(i,e){let t=je[e];if(t===void 0){let n=Fy.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pf(t)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y0(i){return i.replace(By,Hy)}function Hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:e="ENVMAP_MODE_REFRACTION";break}return e}function $y(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fc:e="ENVMAP_BLENDING_MULTIPLY";break;case r0:e="ENVMAP_BLENDING_MIX";break;case a0:e="ENVMAP_BLENDING_ADD";break}return e}function Xy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Vy(t),c=Gy(t),h=Wy(t),u=$y(t),f=Xy(t),d=Ly(t),g=ky(r),_=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),p.length>0&&(p+=`
`)):(m=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?je.tonemapping_pars_fragment:"",t.toneMapping!==ps?Py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),a=pf(a),a=X0(a,t),a=q0(a,t),o=pf(o),o=X0(o,t),o=q0(o,t),a=Y0(a),o=Y0(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,x=y+p+o,b=G0(s,s.VERTEX_SHADER,v),M=G0(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(z){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(M)||"",F=D.trim(),B=N.trim(),J=I.trim(),W=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,M);else{let ae=$0(s,b,"vertex"),he=$0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+F+`
`+ae+`
`+he)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||J==="")&&(j=!1);j&&(z.diagnostics={runnable:W,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(b),s.deleteShader(M),R=new xa(s,_),S=Ny(s,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Ay)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var Yy=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gf(e),t.set(e,n)),n}},gf=class{constructor(e){this.id=Yy++,this.code=e,this.usedTimes=0}};function Zy(i,e,t,n,s,r,a){let o=new ia,l=new mf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,z,D,N){let I=D.fog,F=N.geometry,B=S.isMeshStandardMaterial?D.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),W=J&&J.mapping===To?J.image.height:null,j=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ae=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=ae!==void 0?ae.length:0,te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let Pe,Ze,ke,Y;if(j){let ft=Gi[j];Pe=ft.vertexShader,Ze=ft.fragmentShader}else Pe=S.vertexShader,Ze=S.fragmentShader,l.update(S),ke=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let $=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ge=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,Xe=!!S.map,Ot=!!S.matcap,L=!!J,_t=!!S.aoMap,Ve=!!S.lightMap,De=!!S.bumpMap,Me=!!S.normalMap,yt=!!S.displacementMap,Se=!!S.emissiveMap,We=!!S.metalnessMap,Bt=!!S.roughnessMap,Rt=S.anisotropy>0,C=S.clearcoat>0,E=S.dispersion>0,H=S.iridescence>0,Z=S.sheen>0,Q=S.transmission>0,q=Rt&&!!S.anisotropyMap,Ee=C&&!!S.clearcoatMap,oe=C&&!!S.clearcoatNormalMap,ye=C&&!!S.clearcoatRoughnessMap,Ce=H&&!!S.iridescenceMap,se=H&&!!S.iridescenceThicknessMap,de=Z&&!!S.sheenColorMap,Ne=Z&&!!S.sheenRoughnessMap,ze=!!S.specularMap,ue=!!S.specularColorMap,Oe=!!S.specularIntensityMap,k=Q&&!!S.transmissionMap,ee=Q&&!!S.thicknessMap,le=!!S.gradientMap,we=!!S.alphaMap,ie=S.alphaTest>0,K=!!S.alphaHash,Re=!!S.extensions,qe=ps;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(qe=i.toneMapping);let Tt={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Pe,fragmentShader:Ze,defines:S.defines,customVertexShaderID:ke,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:ge,instancingColor:ge&&N.instanceColor!==null,instancingMorph:ge&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:dn,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Ot,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:W,aoMap:_t,lightMap:Ve,bumpMap:De,normalMap:Me,displacementMap:f&&yt,emissiveMap:Se,normalMapObjectSpace:Me&&S.normalMapType===v0,normalMapTangentSpace:Me&&S.normalMapType===Do,metalnessMap:We,roughnessMap:Bt,anisotropy:Rt,anisotropyMap:q,clearcoat:C,clearcoatMap:Ee,clearcoatNormalMap:oe,clearcoatRoughnessMap:ye,dispersion:E,iridescence:H,iridescenceMap:Ce,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:de,sheenRoughnessMap:Ne,specularMap:ze,specularColorMap:ue,specularIntensityMap:Oe,transmission:Q,transmissionMap:k,thicknessMap:ee,gradientMap:le,opaque:S.transparent===!1&&S.blending===tr&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:ie,alphaHash:K,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:_t&&_(S.aoMap.channel),lightMapUv:Ve&&_(S.lightMap.channel),bumpMapUv:De&&_(S.bumpMap.channel),normalMapUv:Me&&_(S.normalMap.channel),displacementMapUv:yt&&_(S.displacementMap.channel),emissiveMapUv:Se&&_(S.emissiveMap.channel),metalnessMapUv:We&&_(S.metalnessMap.channel),roughnessMapUv:Bt&&_(S.roughnessMap.channel),anisotropyMapUv:q&&_(S.anisotropyMap.channel),clearcoatMapUv:Ee&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(S.sheenRoughnessMap.channel),specularMapUv:ze&&_(S.specularMap.channel),specularColorMapUv:ue&&_(S.specularColorMap.channel),specularIntensityMapUv:Oe&&_(S.specularIntensityMap.channel),transmissionMapUv:k&&_(S.transmissionMap.channel),thicknessMapUv:ee&&_(S.thicknessMap.channel),alphaMapUv:we&&_(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||Rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Xe||we),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pt,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)w.push(z),w.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(y(w,S),v(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let w=g[S.type],z;if(w){let D=Gi[w];z=zn.clone(D.uniforms)}else z=S.uniforms;return z}function b(S,w){let z;for(let D=0,N=h.length;D<N;D++){let I=h[D];if(I.cacheKey===w){z=I,++z.usedTimes;break}}return z===void 0&&(z=new qy(i,w,S,r),h.push(z)),z}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:R}}function Ky(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function K0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function j0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,d,g,_,m){let p=a(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=a(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||jy),n.length>1&&n.sort(f||K0),s.length>1&&s.sort(f||K0)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Jy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new j0,i.set(n,[a])):s>=r.length?(a=new j0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ce};break;case"SpotLight":t={position:new P,direction:new P,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function eb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tb=0;function nb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ib(i){let e=new Qy,t=eb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ae,a=new Ae;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,v=0,x=0,b=0,M=0,T=0;c.sort(nb);for(let S=0,w=c.length;S<w;S++){let z=c[S],D=z.color,N=z.intensity,I=z.distance,F=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(z.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(z.sh.coefficients[B],N);T++}else if(z.isDirectionalLight){let B=e.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,W=t.get(z);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=z.shadow.matrix,y++}n.directional[d]=B,d++}else if(z.isSpotLight){let B=e.get(z);B.position.setFromMatrixPosition(z.matrixWorld),B.color.copy(D).multiplyScalar(N),B.distance=I,B.coneCos=Math.cos(z.angle),B.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),B.decay=z.decay,n.spot[_]=B;let J=z.shadow;if(z.map&&(n.spotLightMap[b]=z.map,b++,J.updateMatrices(z),z.castShadow&&M++),n.spotLightMatrix[_]=J.matrix,z.castShadow){let W=t.get(z);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=F,x++}_++}else if(z.isRectAreaLight){let B=e.get(z);B.color.copy(D).multiplyScalar(N),B.halfWidth.set(z.width*.5,0,0),B.halfHeight.set(0,z.height*.5,0),n.rectArea[m]=B,m++}else if(z.isPointLight){let B=e.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),B.distance=z.distance,B.decay=z.decay,z.castShadow){let J=z.shadow,W=t.get(z);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=z.shadow.matrix,v++}n.point[g]=B,g++}else if(z.isHemisphereLight){let B=e.get(z);B.skyColor.copy(z.color).multiplyScalar(N),B.groundColor.copy(z.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=T,n.version=tb++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function J0(i){let e=new ib(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function sb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new J0(i),e.set(s,[o])):r>=a.length?(o=new J0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`;function ob(i,e,t){let n=new Ds,s=new be,r=new be,a=new $e,o=new Yl({depthPacking:g0}),l=new Zl,c={},h=t.maxTextureSize,u={[jn]:pn,[pn]:jn,[Pt]:Pt},f=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:rb,fragmentShader:ab}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let p=this.type;this.render=function(M,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(hn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==Vi&&this.type===Vi,I=p===Vi&&this.type!==Vi;for(let F=0,B=M.length;F<B;F++){let J=M[F],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();if(s.multiply(j),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,W.mapSize.y=r.y)),W.map===null||N===!0||I===!0){let he=this.type!==Vi?{minFilter:kt,magFilter:kt}:{};W.map!==null&&W.map.dispose(),W.map=new lt(s.x,s.y,he),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ae=W.getViewportCount();for(let he=0;he<ae;he++){let te=W.getViewport(he);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),D.viewport(a),W.updateMatrices(J,he),n=W.getFrustum(),x(T,R,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Vi&&y(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,z)};function y(M,T){let R=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new lt(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,R,d,_,null)}function v(M,T,R,S){let w=null,z=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)w=z;else if(w=R.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=w.uuid,N=T.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let F=I[N];F===void 0&&(F=w.clone(),I[N]=F,T.addEventListener("dispose",b)),w=F}if(w.visible=T.visible,w.wireframe=T.wireframe,S===Vi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=R}return w}function x(M,T,R,S,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Vi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let N=e.update(M),I=M.material;if(Array.isArray(I)){let F=N.groups;for(let B=0,J=F.length;B<J;B++){let W=F[B],j=I[W.materialIndex];if(j&&j.visible){let ae=v(M,j,S,w);M.onBeforeShadow(i,M,T,R,N,ae,W),i.renderBufferDirect(R,null,N,ae,M,W),M.onAfterShadow(i,M,T,R,N,ae,W)}}}else if(I.visible){let F=v(M,I,S,w);M.onBeforeShadow(i,M,T,R,N,F,null),i.renderBufferDirect(R,null,N,F,M,null),M.onAfterShadow(i,M,T,R,N,F,null)}}let D=M.children;for(let N=0,I=D.length;N<I;N++)x(D[N],T,R,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let R in c){let S=c[R],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var lb={[rc]:ac,[oc]:hc,[lc]:uc,[nr]:cc,[ac]:rc,[hc]:oc,[uc]:lc,[cc]:nr};function cb(i,e){function t(){let k=!1,ee=new $e,le=null,we=new $e(0,0,0,0);return{setMask:function(ie){le!==ie&&!k&&(i.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){k=ie},setClear:function(ie,K,Re,qe,Tt){Tt===!0&&(ie*=qe,K*=qe,Re*=qe),ee.set(ie,K,Re,qe),we.equals(ee)===!1&&(i.clearColor(ie,K,Re,qe),we.copy(ee))},reset:function(){k=!1,le=null,we.set(-1,0,0,0)}}}function n(){let k=!1,ee=!1,le=null,we=null,ie=null;return{setReversed:function(K){if(ee!==K){let Re=e.get("EXT_clip_control");K?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=K;let qe=ie;ie=null,this.setClear(qe)}},getReversed:function(){return ee},setTest:function(K){K?$(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(K){le!==K&&!k&&(i.depthMask(K),le=K)},setFunc:function(K){if(ee&&(K=lb[K]),we!==K){switch(K){case rc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=K}},setLocked:function(K){k=K},setClear:function(K){ie!==K&&(ee&&(K=1-K),i.clearDepth(K),ie=K)},reset:function(){k=!1,le=null,we=null,ie=null,ee=!1}}}function s(){let k=!1,ee=null,le=null,we=null,ie=null,K=null,Re=null,qe=null,Tt=null;return{setTest:function(ft){k||(ft?$(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(ft){ee!==ft&&!k&&(i.stencilMask(ft),ee=ft)},setFunc:function(ft,es,Pi){(le!==ft||we!==es||ie!==Pi)&&(i.stencilFunc(ft,es,Pi),le=ft,we=es,ie=Pi)},setOp:function(ft,es,Pi){(K!==ft||Re!==es||qe!==Pi)&&(i.stencilOp(ft,es,Pi),K=ft,Re=es,qe=Pi)},setLocked:function(ft){k=ft},setClear:function(ft){Tt!==ft&&(i.clearStencil(ft),Tt=ft)},reset:function(){k=!1,ee=null,le=null,we=null,ie=null,K=null,Re=null,qe=null,Tt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,b=null,M=null,T=new ce(0,0,0),R=0,S=!1,w=null,z=null,D=null,N=null,I=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let j=null,ae={},he=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),Pe=new $e().fromArray(he),Ze=new $e().fromArray(te);function ke(k,ee,le,we){let ie=new Uint8Array(4),K=i.createTexture();i.bindTexture(k,K),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<le;Re++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(ee+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return K}let Y={};Y[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(nr),De(!1),Me(Uu),$(i.CULL_FACE),_t(hn);function $(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ne(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ge(k,ee){return u[k]!==ee?(i.bindFramebuffer(k,ee),u[k]=ee,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ee),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function pe(k,ee){let le=d,we=!1;if(k){le=f.get(ee),le===void 0&&(le=[],f.set(ee,le));let ie=k.textures;if(le.length!==ie.length||le[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Re=ie.length;K<Re;K++)le[K]=i.COLOR_ATTACHMENT0+K;le.length=ie.length,we=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,we=!0);we&&i.drawBuffers(le)}function Xe(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Ot={[Jn]:i.FUNC_ADD,[Xp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};Ot[Yp]=i.MIN,Ot[Zp]=i.MAX;let L={[pr]:i.ZERO,[sc]:i.ONE,[Kp]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[e0]:i.SRC_ALPHA_SATURATE,[Eo]:i.DST_COLOR,[wo]:i.DST_ALPHA,[jp]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[t0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[s0]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(k,ee,le,we,ie,K,Re,qe,Tt,ft){if(k===hn){_===!0&&(ne(i.BLEND),_=!1);return}if(_===!1&&($(i.BLEND),_=!0),k!==ua){if(k!==m||ft!==S){if((p!==Jn||x!==Jn)&&(i.blendEquation(i.FUNC_ADD),p=Jn,x=Jn),ft)switch(k){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,b=null,M=null,T.set(0,0,0),R=0,m=k,S=ft}return}ie=ie||ee,K=K||le,Re=Re||we,(ee!==p||ie!==x)&&(i.blendEquationSeparate(Ot[ee],Ot[ie]),p=ee,x=ie),(le!==y||we!==v||K!==b||Re!==M)&&(i.blendFuncSeparate(L[le],L[we],L[K],L[Re]),y=le,v=we,b=K,M=Re),(qe.equals(T)===!1||Tt!==R)&&(i.blendColor(qe.r,qe.g,qe.b,Tt),T.copy(qe),R=Tt),m=k,S=!1}function Ve(k,ee){k.side===Pt?ne(i.CULL_FACE):$(i.CULL_FACE);let le=k.side===pn;ee&&(le=!le),De(le),k.blending===tr&&k.transparent===!1?_t(hn):_t(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let we=k.stencilWrite;o.setTest(we),we&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function Me(k){k!==Wp?($(i.CULL_FACE),k!==z&&(k===Uu?i.cullFace(i.BACK):k===$p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),z=k}function yt(k){k!==D&&(B&&i.lineWidth(k),D=k)}function Se(k,ee,le){k?($(i.POLYGON_OFFSET_FILL),(N!==ee||I!==le)&&(i.polygonOffset(ee,le),N=ee,I=le)):ne(i.POLYGON_OFFSET_FILL)}function We(k){k?$(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function Bt(k){k===void 0&&(k=i.TEXTURE0+F-1),j!==k&&(i.activeTexture(k),j=k)}function Rt(k,ee,le){le===void 0&&(j===null?le=i.TEXTURE0+F-1:le=j);let we=ae[le];we===void 0&&(we={type:void 0,texture:void 0},ae[le]=we),(we.type!==k||we.texture!==ee)&&(j!==le&&(i.activeTexture(le),j=le),i.bindTexture(k,ee||Y[k]),we.type=k,we.texture=ee)}function C(){let k=ae[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(k){Pe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Pe.copy(k))}function Ne(k){Ze.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ze.copy(k))}function ze(k,ee){let le=c.get(ee);le===void 0&&(le=new WeakMap,c.set(ee,le));let we=le.get(k);we===void 0&&(we=i.getUniformBlockIndex(ee,k.name),le.set(k,we))}function ue(k,ee){let we=c.get(ee).get(k);l.get(ee)!==we&&(i.uniformBlockBinding(ee,we,k.__bindingPointIndex),l.set(ee,we))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ae={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,b=null,M=null,T=new ce(0,0,0),R=0,S=!1,w=null,z=null,D=null,N=null,I=null,Pe.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ne,bindFramebuffer:ge,drawBuffers:pe,useProgram:Xe,setBlending:_t,setMaterial:Ve,setFlipSided:De,setCullFace:Me,setLineWidth:yt,setPolygonOffset:Se,setScissorTest:We,activeTexture:Bt,bindTexture:Rt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:H,texImage2D:Ce,texImage3D:se,updateUBOMapping:ze,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:ye,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Ee,scissor:de,viewport:Ne,reset:Oe}}function hb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):Qr("canvas")}function _(C,E,H){let Z=1,Q=Rt(C);if((Q.width>H||Q.height>H)&&(Z=H/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(Z*Q.width),Ee=Math.floor(Z*Q.height);u===void 0&&(u=g(q,Ee));let oe=E?g(q,Ee):u;return oe.width=q,oe.height=Ee,oe.getContext("2d").drawImage(C,0,0,q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Ee+")."),oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,E,H,Z,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=E;if(E===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),E===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),E===i.RGBA){let Ee=Q?ja:Qe.getTransfer(Z);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=Ee===pt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(C,E){let H;return C?E===null||E===Ai||E===ks?H=i.DEPTH24_STENCIL8:E===yn?H=i.DEPTH32F_STENCIL8:E===da&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===ks?H=i.DEPTH_COMPONENT24:E===yn?H=i.DEPTH_COMPONENT32F:E===da&&(H=i.DEPTH_COMPONENT16),H}function b(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==kt&&C.minFilter!==qt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function M(C){let E=C.target;E.removeEventListener("dispose",M),R(E),E.isVideoTexture&&h.delete(E)}function T(C){let E=C.target;E.removeEventListener("dispose",T),w(E)}function R(C){let E=n.get(C);if(E.__webglInit===void 0)return;let H=C.source,Z=f.get(H);if(Z){let Q=Z[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys(Z).length===0&&f.delete(H)}n.remove(C)}function S(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let H=C.source,Z=f.get(H);delete Z[E.__cacheKey],a.memory.textures--}function w(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let Q=0;Q<E.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=C.textures;for(let Z=0,Q=H.length;Z<Q;Z++){let q=n.get(H[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(C)}let z=0;function D(){z=0}function N(){let C=z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function I(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function F(C,E){let H=n.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function B(C,E){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Y(H,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function J(C,E){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Y(H,C,E);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function W(C,E){let H=n.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let j={[Jt]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},ae={[kt]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},he={[x0]:i.NEVER,[w0]:i.ALWAYS,[_0]:i.LESS,[Ku]:i.LEQUAL,[y0]:i.EQUAL,[S0]:i.GEQUAL,[b0]:i.GREATER,[M0]:i.NOTEQUAL};function te(C,E){if(E.type===yn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===qt||E.magFilter===fa||E.magFilter===vr||E.magFilter===Cn||E.minFilter===qt||E.minFilter===fa||E.minFilter===vr||E.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ae[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ae[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,he[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==vr&&E.minFilter!==Cn||E.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Pe(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",M));let Z=E.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let q=I(E);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[q].usedTimes++;let Ee=Q[C.__cacheKey];Ee!==void 0&&(Q[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(E)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return H}function Ze(C,E,H){return Math.floor(Math.floor(C/H)/E)}function ke(C,E,H,Z){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,Z,E.data);else{q.sort((se,de)=>se.start-de.start);let Ee=0;for(let se=1;se<q.length;se++){let de=q[Ee],Ne=q[se],ze=de.start+de.count,ue=Ze(Ne.start,E.width,4),Oe=Ze(de.start,E.width,4);Ne.start<=ze+1&&ue===Oe&&Ze(Ne.start+Ne.count-1,E.width,4)===ue?de.count=Math.max(de.count,Ne.start+Ne.count-de.start):(++Ee,q[Ee]=Ne)}q.length=Ee+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let se=0,de=q.length;se<de;se++){let Ne=q[se],ze=Math.floor(Ne.start/4),ue=Math.ceil(Ne.count/4),Oe=ze%E.width,k=Math.floor(ze/E.width),ee=ue,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Oe,k,ee,le,H,Z,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function Y(C,E,H){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=Pe(C,E),q=E.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+H);let Ee=n.get(q);if(q.version!==Ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let oe=Qe.getPrimaries(Qe.workingColorSpace),ye=E.colorSpace===ms?null:Qe.getPrimaries(E.colorSpace),Ce=E.colorSpace===ms||oe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let se=_(E.image,!1,s.maxTextureSize);se=Bt(E,se);let de=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type),ze=v(E.internalFormat,de,Ne,E.colorSpace,E.isVideoTexture);te(Z,E);let ue,Oe=E.mipmaps,k=E.isVideoTexture!==!0,ee=Ee.__version===void 0||Q===!0,le=q.dataReady,we=b(E,se);if(E.isDepthTexture)ze=x(E.format===Ns,E.type),ee&&(k?t.texStorage2D(i.TEXTURE_2D,1,ze,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ze,se.width,se.height,0,de,Ne,null));else if(E.isDataTexture)if(Oe.length>0){k&&ee&&t.texStorage2D(i.TEXTURE_2D,we,ze,Oe[0].width,Oe[0].height);for(let ie=0,K=Oe.length;ie<K;ie++)ue=Oe[ie],k?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,de,Ne,ue.data):t.texImage2D(i.TEXTURE_2D,ie,ze,ue.width,ue.height,0,de,Ne,ue.data);E.generateMipmaps=!1}else k?(ee&&t.texStorage2D(i.TEXTURE_2D,we,ze,se.width,se.height),le&&ke(E,se,de,Ne)):t.texImage2D(i.TEXTURE_2D,0,ze,se.width,se.height,0,de,Ne,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,ze,Oe[0].width,Oe[0].height,se.depth);for(let ie=0,K=Oe.length;ie<K;ie++)if(ue=Oe[ie],E.format!==fn)if(de!==null)if(k){if(le)if(E.layerUpdates.size>0){let Re=sf(ue.width,ue.height,E.format,E.type);for(let qe of E.layerUpdates){let Tt=ue.data.subarray(qe*Re/ue.data.BYTES_PER_ELEMENT,(qe+1)*Re/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,qe,ue.width,ue.height,1,de,Tt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,se.depth,de,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,ze,ue.width,ue.height,se.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,se.depth,de,Ne,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,ze,ue.width,ue.height,se.depth,0,de,Ne,ue.data)}else{k&&ee&&t.texStorage2D(i.TEXTURE_2D,we,ze,Oe[0].width,Oe[0].height);for(let ie=0,K=Oe.length;ie<K;ie++)ue=Oe[ie],E.format!==fn?de!==null?k?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,de,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,ze,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,de,Ne,ue.data):t.texImage2D(i.TEXTURE_2D,ie,ze,ue.width,ue.height,0,de,Ne,ue.data)}else if(E.isDataArrayTexture)if(k){if(ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,ze,se.width,se.height,se.depth),le)if(E.layerUpdates.size>0){let ie=sf(se.width,se.height,E.format,E.type);for(let K of E.layerUpdates){let Re=se.data.subarray(K*ie/se.data.BYTES_PER_ELEMENT,(K+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,de,Ne,Re)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,de,Ne,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,se.width,se.height,se.depth,0,de,Ne,se.data);else if(E.isData3DTexture)k?(ee&&t.texStorage3D(i.TEXTURE_3D,we,ze,se.width,se.height,se.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,de,Ne,se.data)):t.texImage3D(i.TEXTURE_3D,0,ze,se.width,se.height,se.depth,0,de,Ne,se.data);else if(E.isFramebufferTexture){if(ee)if(k)t.texStorage2D(i.TEXTURE_2D,we,ze,se.width,se.height);else{let ie=se.width,K=se.height;for(let Re=0;Re<we;Re++)t.texImage2D(i.TEXTURE_2D,Re,ze,ie,K,0,de,Ne,null),ie>>=1,K>>=1}}else if(Oe.length>0){if(k&&ee){let ie=Rt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,we,ze,ie.width,ie.height)}for(let ie=0,K=Oe.length;ie<K;ie++)ue=Oe[ie],k?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de,Ne,ue):t.texImage2D(i.TEXTURE_2D,ie,ze,de,Ne,ue);E.generateMipmaps=!1}else if(k){if(ee){let ie=Rt(se);t.texStorage2D(i.TEXTURE_2D,we,ze,ie.width,ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ne,se)}else t.texImage2D(i.TEXTURE_2D,0,ze,de,Ne,se);m(E)&&p(Z),Ee.__version=q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function $(C,E,H){if(E.image.length!==6)return;let Z=Pe(C,E),Q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let q=n.get(Q);if(Q.version!==q.__version||Z===!0){t.activeTexture(i.TEXTURE0+H);let Ee=Qe.getPrimaries(Qe.workingColorSpace),oe=E.colorSpace===ms?null:Qe.getPrimaries(E.colorSpace),ye=E.colorSpace===ms||Ee===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,de=[];for(let K=0;K<6;K++)!Ce&&!se?de[K]=_(E.image[K],!0,s.maxCubemapSize):de[K]=se?E.image[K].image:E.image[K],de[K]=Bt(E,de[K]);let Ne=de[0],ze=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),Oe=v(E.internalFormat,ze,ue,E.colorSpace),k=E.isVideoTexture!==!0,ee=q.__version===void 0||Z===!0,le=Q.dataReady,we=b(E,Ne);te(i.TEXTURE_CUBE_MAP,E);let ie;if(Ce){k&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Oe,Ne.width,Ne.height);for(let K=0;K<6;K++){ie=de[K].mipmaps;for(let Re=0;Re<ie.length;Re++){let qe=ie[Re];E.format!==fn?ze!==null?k?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,0,0,qe.width,qe.height,ze,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,Oe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,0,0,qe.width,qe.height,ze,ue,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,Oe,qe.width,qe.height,0,ze,ue,qe.data)}}}else{if(ie=E.mipmaps,k&&ee){ie.length>0&&we++;let K=Rt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Oe,K.width,K.height)}for(let K=0;K<6;K++)if(se){k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de[K].width,de[K].height,ze,ue,de[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,de[K].width,de[K].height,0,ze,ue,de[K].data);for(let Re=0;Re<ie.length;Re++){let Tt=ie[Re].image[K].image;k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,0,0,Tt.width,Tt.height,ze,ue,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,Oe,Tt.width,Tt.height,0,ze,ue,Tt.data)}}else{k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ze,ue,de[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,ze,ue,de[K]);for(let Re=0;Re<ie.length;Re++){let qe=ie[Re];k?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,0,0,ze,ue,qe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,Oe,ze,ue,qe.image[K])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),q.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ne(C,E,H,Z,Q,q){let Ee=r.convert(H.format,H.colorSpace),oe=r.convert(H.type),ye=v(H.internalFormat,Ee,oe,H.colorSpace),Ce=n.get(E),se=n.get(H);if(se.__renderTarget=E,!Ce.__hasExternalTextures){let de=Math.max(1,E.width>>q),Ne=Math.max(1,E.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,ye,de,Ne,E.depth,0,Ee,oe,null):t.texImage2D(Q,q,ye,de,Ne,0,Ee,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,se.__webglTexture,0,yt(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,se.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let Z=E.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,q=x(E.stencilBuffer,Q),Ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=yt(E);Se(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,q,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let Z=E.textures;for(let Q=0;Q<Z.length;Q++){let q=Z[Q],Ee=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),ye=v(q.internalFormat,Ee,oe,q.colorSpace),Ce=yt(E);H&&Se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ye,E.width,E.height):Se(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,ye,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ye,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let Q=Z.__webglTexture,q=yt(E);if(E.depthTexture.format===Jr)Se(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Ns)Se(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xe(C){let E=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?pe(E.__webglFramebuffer[0],C):pe(E.__webglFramebuffer,C)}else if(H){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),ge(E.__webglDepthbuffer[Z],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ge(E.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(C,E,H){let Z=n.get(C);E!==void 0&&ne(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Xe(C)}function L(C){let E=C.texture,H=n.get(C),Z=n.get(E);C.addEventListener("dispose",T);let Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[oe]=[];for(let ye=0;ye<E.mipmaps.length;ye++)H.__webglFramebuffer[oe][ye]=i.createFramebuffer()}else H.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)H.__webglFramebuffer[oe]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let oe=0,ye=Q.length;oe<ye;oe++){let Ce=n.get(Q[oe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let ye=Q[oe];H.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[oe]);let Ce=r.convert(ye.format,ye.colorSpace),se=r.convert(ye.type),de=v(ye.internalFormat,Ce,se,ye.colorSpace,C.isXRRenderTarget===!0),Ne=yt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,de,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,H.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),te(i.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)ne(H.__webglFramebuffer[oe][ye],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye);else ne(H.__webglFramebuffer[oe],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let oe=0,ye=Q.length;oe<ye;oe++){let Ce=Q[oe],se=n.get(Ce),de=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,se.__webglTexture),te(de,Ce),ne(H.__webglFramebuffer,C,Ce,i.COLOR_ATTACHMENT0+oe,de,0),m(Ce)&&p(de)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),te(oe,E),E.mipmaps&&E.mipmaps.length>0)for(let ye=0;ye<E.mipmaps.length;ye++)ne(H.__webglFramebuffer[ye],C,E,i.COLOR_ATTACHMENT0,oe,ye);else ne(H.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,oe,0);m(E)&&p(oe),t.unbindTexture()}C.depthBuffer&&Xe(C)}function _t(C){let E=C.textures;for(let H=0,Z=E.length;H<Z;H++){let Q=E[H];if(m(Q)){let q=y(C),Ee=n.get(Q).__webglTexture;t.bindTexture(q,Ee),p(q),t.unbindTexture()}}}let Ve=[],De=[];function Me(C){if(C.samples>0){if(Se(C)===!1){let E=C.textures,H=C.width,Z=C.height,Q=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),oe=E.length>1;if(oe)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let ye=C.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let se=n.get(E[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,Q,i.NEAREST),l===!0&&(Ve.length=0,De.length=0,Ve.push(i.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ve.push(q),De.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let se=n.get(E[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function yt(C){return Math.min(s.maxSamples,C.samples)}function Se(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Bt(C,E){let H=C.colorSpace,Z=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==dn&&H!==ms&&(Qe.getTransfer(H)===pt?(Z!==fn||Q!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Ot,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Se}function ub(i,e){function t(n,s=ms){let r,a=Qe.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===da)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===qu)return i.RGB;if(n===fn)return i.RGBA;if(n===Jr)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===pa)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===Yu)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===zo||n===Io)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===zc||n===Ic||n===Pc||n===Dc||n===Lc||n===kc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===Hc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Wc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new st({vertexShader:fb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new vf,p={},y=t.getContextAttributes(),v=null,x=null,b=[],M=[],T=new be,R=null,S=new It;S.viewport=new $e;let w=new It;w.viewport=new $e;let z=[S,w],D=new nc,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=b[Y];return $===void 0&&($=new sa,b[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=b[Y];return $===void 0&&($=new sa,b[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=b[Y];return $===void 0&&($=new sa,b[Y]=$),$.getHandSpace()};function F(Y){let $=M.indexOf(Y.inputSource);if($===-1)return;let ne=b[$];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,c||a),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<b.length;Y++){let $=M[Y];$!==null&&(M[Y]=null,b[Y].disconnect($))}N=null,I=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),d=null,f=null,u=null,s=null,x=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ge=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Ns:Jr,ge=y.stencil?ks:Ai);let Xe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new lt(f.textureWidth,f.textureHeight,{format:fn,type:ei,depthTexture:new cs(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new lt(d.framebufferWidth,d.framebufferHeight,{format:fn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let $=0;$<Y.removed.length;$++){let ne=Y.removed[$],ge=M.indexOf(ne);ge>=0&&(M[ge]=null,b[ge].disconnect(ne))}for(let $=0;$<Y.added.length;$++){let ne=Y.added[$],ge=M.indexOf(ne);if(ge===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=M.length){M.push(ne),ge=Xe;break}else if(M[Xe]===null){M[Xe]=ne,ge=Xe;break}if(ge===-1)break}let pe=b[ge];pe&&pe.connect(ne)}}let W=new P,j=new P;function ae(Y,$,ne){W.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(ne.matrixWorld);let ge=W.distanceTo(j),pe=$.projectionMatrix.elements,Xe=ne.projectionMatrix.elements,Ot=pe[14]/(pe[10]-1),L=pe[14]/(pe[10]+1),_t=(pe[9]+1)/pe[5],Ve=(pe[9]-1)/pe[5],De=(pe[8]-1)/pe[0],Me=(Xe[8]+1)/Xe[0],yt=Ot*De,Se=Ot*Me,We=ge/(-De+Me),Bt=We*-De;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Bt),Y.translateZ(We),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),pe[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Rt=Ot+We,C=L+We,E=yt-Bt,H=Se+(ge-Bt),Z=_t*L/C*Rt,Q=Ve*L/C*Rt;Y.projectionMatrix.makePerspective(E,H,Z,Q,Rt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,ne=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),D.near=w.near=S.near=$,D.far=w.far=S.far=ne,(N!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,I=D.far),D.layers.mask=Y.layers.mask|6,S.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let ge=Y.parent,pe=D.cameras;he(D,ge);for(let Xe=0;Xe<pe.length;Xe++)he(pe[Xe],ge);pe.length===2?ae(D,S,w):D.projectionMatrix.copy(S.projectionMatrix),te(Y,D,ge)};function te(Y,$,ne){ne===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=rr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let Pe=null;function Ze(Y,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ge=!1;ne.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let L=0;L<ne.length;L++){let _t=ne[L],Ve=null;if(d!==null)Ve=d.getViewport(_t);else{let Me=u.getViewSubImage(f,_t);Ve=Me.viewport,L===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let De=z[L];De===void 0&&(De=new It,De.layers.enable(L),De.viewport=new $e,z[L]=De),De.matrix.fromArray(_t.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(_t.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),L===0&&(D.matrix.copy(De.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(De)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(ne[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ne.length;L++){let _t=ne[L].camera;if(_t){let Ve=p[_t];Ve||(Ve=new ho,p[_t]=Ve);let De=u.getCameraImage(_t);Ve.sourceTexture=De}}}}for(let ne=0;ne<b.length;ne++){let ge=M[ne],pe=b[ne];ge!==null&&pe!==void 0&&pe.update(ge,$,c||a)}Pe&&Pe(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let ke=new Q0;ke.setAnimationLoop(Ze),this.setAnimationLoop=function(Y){Pe=Y},this.dispose=function(){}}},yr=new Bn,pb=new Ae;function mb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ef(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,yr.copy(x),yr.x*=-1,yr.y*=-1,yr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),m.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(yr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(y,b);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let v=u();y.__bindingPointIndex=v;let x=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],x=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,T=x.length;M<T;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,w=R.length;S<w;S++){let z=R[S];if(d(z,M,S,b)===!0){let D=z.__offset,N=Array.isArray(z.value)?z.value:[z.value],I=0;for(let F=0;F<N.length;F++){let B=N[F],J=_(B);typeof B=="number"||typeof B=="boolean"?(z.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+I,z.__data)):B.isMatrix3?(z.__data[0]=B.elements[0],z.__data[1]=B.elements[1],z.__data[2]=B.elements[2],z.__data[3]=0,z.__data[4]=B.elements[3],z.__data[5]=B.elements[4],z.__data[6]=B.elements[5],z.__data[7]=0,z.__data[8]=B.elements[6],z.__data[9]=B.elements[7],z.__data[10]=B.elements[8],z.__data[11]=0):(B.toArray(z.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,x,b){let M=y.value,T=v+"_"+x;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let R=b[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return b[T]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(y){let v=y.uniforms,x=0,b=16;for(let T=0,R=v.length;T<R;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,z=S.length;w<z;w++){let D=S[w],N=Array.isArray(D.value)?D.value:[D.value];for(let I=0,F=N.length;I<F;I++){let B=N[I],J=_(B),W=x%b,j=W%J.boundary,ae=W+j;x+=j,ae!==0&&b-ae<J.storage&&(x+=b-ae),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=J.storage}}}let M=x%b;return M>0&&(x+=b-M),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Qc=class{constructor(e={}){let{canvas:t=E0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=Xt;let M=0,T=0,R=null,S=-1,w=null,z=new $e,D=new $e,N=null,I=new ce(0),F=0,B=t.width,J=t.height,W=1,j=null,ae=null,he=new $e(0,0,B,J),te=new $e(0,0,B,J),Pe=!1,Ze=new Ds,ke=!1,Y=!1,$=new Ae,ne=new P,ge=new $e,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Ot(){return R===null?W:1}let L=n;function _t(A,U){return t.getContext(A,U)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ie,!1),L===null){let U="webgl2";if(L=_t(U,A),L===null)throw _t(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ve,De,Me,yt,Se,We,Bt,Rt,C,E,H,Z,Q,q,Ee,oe,ye,Ce,se,de,Ne,ze,ue,Oe;function k(){Ve=new L_(L),Ve.init(),ze=new ub(L,Ve),De=new A_(L,Ve,e,ze),Me=new cb(L,Ve),De.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),yt=new U_(L),Se=new Ky,We=new hb(L,Ve,Me,Se,De,ze,yt),Bt=new C_(x),Rt=new D_(x),C=new Gv(L),ue=new E_(L,C),E=new k_(L,C,yt,ue),H=new O_(L,E,C,yt),se=new F_(L,De,We),oe=new R_(Se),Z=new Zy(x,Bt,Rt,Ve,De,ue,oe),Q=new mb(x,Se),q=new Jy,Ee=new sb(Ve),Ce=new w_(x,Bt,Rt,Me,H,d,l),ye=new ob(x,H,De),Oe=new gb(L,yt,De,Me),de=new T_(L,Ve,yt),Ne=new N_(L,Ve,yt),yt.programs=Z.programs,x.capabilities=De,x.extensions=Ve,x.properties=Se,x.renderLists=q,x.shadowMap=ye,x.state=Me,x.info=yt}k();let ee=new xf(x,L);this.xr=ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(B,J,!1))},this.getSize=function(A){return A.set(B,J)},this.setSize=function(A,U,V=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,J=U,t.width=Math.floor(A*W),t.height=Math.floor(U*W),V===!0&&(t.style.width=A+"px",t.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(B*W,J*W).floor()},this.setDrawingBufferSize=function(A,U,V){B=A,J=U,W=V,t.width=Math.floor(A*V),t.height=Math.floor(U*V),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,U,V,G){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,U,V,G),Me.viewport(z.copy(he).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,U,V,G){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,U,V,G),Me.scissor(D.copy(te).multiplyScalar(W).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(A){Me.setScissorTest(Pe=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,V=!0){let G=0;if(A){let O=!1;if(R!==null){let re=R.texture.format;O=re===bc||re===yc||re===Ao}if(O){let re=R.texture.type,me=re===ei||re===Ai||re===da||re===ks||re===xc||re===_c,Te=Ce.getClearColor(),xe=Ce.getClearAlpha(),Fe=Te.r,Be=Te.g,Ie=Te.b;me?(g[0]=Fe,g[1]=Be,g[2]=Ie,g[3]=xe,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Fe,_[1]=Be,_[2]=Ie,_[3]=xe,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}U&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ce.dispose(),q.dispose(),Ee.dispose(),Se.dispose(),Bt.dispose(),Rt.dispose(),H.dispose(),ue.dispose(),Oe.dispose(),Z.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Pi),ee.removeEventListener("sessionend",Jd),Xs.stop()};function le(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=yt.autoReset,U=ye.enabled,V=ye.autoUpdate,G=ye.needsUpdate,O=ye.type;k(),yt.autoReset=A,ye.enabled=U,ye.autoUpdate=V,ye.needsUpdate=G,ye.type=O}function ie(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){let U=A.target;U.removeEventListener("dispose",K),Re(U)}function Re(A){qe(A),Se.remove(A)}function qe(A){let U=Se.get(A).programs;U!==void 0&&(U.forEach(function(V){Z.releaseProgram(V)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,V,G,O,re){U===null&&(U=pe);let me=O.isMesh&&O.matrixWorld.determinant()<0,Te=Ig(A,U,V,G,O);Me.setMaterial(G,me);let xe=V.index,Fe=1;if(G.wireframe===!0){if(xe=E.getWireframeAttribute(V),xe===void 0)return;Fe=2}let Be=V.drawRange,Ie=V.attributes.position,it=Be.start*Fe,bt=(Be.start+Be.count)*Fe;re!==null&&(it=Math.max(it,re.start*Fe),bt=Math.min(bt,(re.start+re.count)*Fe)),xe!==null?(it=Math.max(it,0),bt=Math.min(bt,xe.count)):Ie!=null&&(it=Math.max(it,0),bt=Math.min(bt,Ie.count));let Ht=bt-it;if(Ht<0||Ht===1/0)return;ue.setup(O,G,Te,V,xe);let Ct,Mt=de;if(xe!==null&&(Ct=C.get(xe),Mt=Ne,Mt.setIndex(Ct)),O.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*Ot()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(O.isLine){let Le=G.linewidth;Le===void 0&&(Le=1),Me.setLineWidth(Le*Ot()),O.isLineSegments?Mt.setMode(L.LINES):O.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else O.isPoints?Mt.setMode(L.POINTS):O.isSprite&&Mt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Le=O._multiDrawStarts,Dt=O._multiDrawCounts,ot=O._multiDrawCount,qn=xe?C.get(xe).bytesPerElement:1,Lr=Se.get(G).currentProgram.getUniforms();for(let Yn=0;Yn<ot;Yn++)Lr.setValue(L,"_gl_DrawID",Yn),Mt.render(Le[Yn]/qn,Dt[Yn])}else if(O.isInstancedMesh)Mt.renderInstances(it,Ht,O.count);else if(V.isInstancedBufferGeometry){let Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Dt=Math.min(V.instanceCount,Le);Mt.renderInstances(it,Ht,Dt)}else Mt.render(it,Ht)};function Tt(A,U,V){A.transparent===!0&&A.side===Pt&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,hl(A,U,V),A.side=jn,A.needsUpdate=!0,hl(A,U,V),A.side=Pt):hl(A,U,V)}this.compile=function(A,U,V=null){V===null&&(V=A),p=Ee.get(V),p.init(U),v.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let re=O.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){let Te=re[me];Tt(Te,V,O),G.add(Te)}else Tt(re,V,O),G.add(re)}),p=v.pop(),G},this.compileAsync=function(A,U,V=null){let G=this.compile(A,U,V);return new Promise(O=>{function re(){if(G.forEach(function(me){Se.get(me).currentProgram.isReady()&&G.delete(me)}),G.size===0){O(A);return}setTimeout(re,10)}Ve.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ft=null;function es(A){ft&&ft(A)}function Pi(){Xs.stop()}function Jd(){Xs.start()}let Xs=new Q0;Xs.setAnimationLoop(es),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(A){ft=A,ee.setAnimationLoop(A),A===null?Xs.stop():Xs.start()},ee.addEventListener("sessionstart",Pi),ee.addEventListener("sessionend",Jd),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(U),U=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,U,R),p=Ee.get(A,v.length),p.init(U),v.push(p),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ze.setFromProjectionMatrix($,ui,U.reversedDepth),Y=this.localClippingEnabled,ke=oe.init(this.clippingPlanes,Y),m=q.get(A,y.length),m.init(),y.push(m),ee.enabled===!0&&ee.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&qh(re,U,-1/0,x.sortObjects)}qh(A,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(j,ae),Xe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Xe&&Ce.addToRenderList(m,A),this.info.render.frame++,ke===!0&&oe.beginShadows();let V=p.state.shadowsArray;ye.render(V,A,U),ke===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){let re=U.cameras;if(O.length>0)for(let me=0,Te=re.length;me<Te;me++){let xe=re[me];ep(G,O,A,xe)}Xe&&Ce.render(A);for(let me=0,Te=re.length;me<Te;me++){let xe=re[me];Qd(m,A,xe,xe.viewport)}}else O.length>0&&ep(G,O,A,U),Xe&&Ce.render(A),Qd(m,A,U);R!==null&&T===0&&(We.updateMultisampleRenderTarget(R),We.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,U),ue.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],ke===!0&&oe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function qh(A,U,V,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ze.intersectsSprite(A)){G&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let me=H.update(A),Te=A.material;Te.visible&&m.push(A,me,Te,V,ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ze.intersectsObject(A))){let me=H.update(A),Te=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ge.copy(me.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(Te)){let xe=me.groups;for(let Fe=0,Be=xe.length;Fe<Be;Fe++){let Ie=xe[Fe],it=Te[Ie.materialIndex];it&&it.visible&&m.push(A,me,it,V,ge.z,Ie)}}else Te.visible&&m.push(A,me,Te,V,ge.z,null)}}let re=A.children;for(let me=0,Te=re.length;me<Te;me++)qh(re[me],U,V,G)}function Qd(A,U,V,G){let O=A.opaque,re=A.transmissive,me=A.transparent;p.setupLightsView(V),ke===!0&&oe.setGlobalState(x.clippingPlanes,V),G&&Me.viewport(z.copy(G)),O.length>0&&cl(O,U,V),re.length>0&&cl(re,U,V),me.length>0&&cl(me,U,V),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ep(A,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new lt(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Vt:ei,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let re=p.state.transmissionRenderTarget[G.id],me=G.viewport||z;re.setSize(me.z*x.transmissionResolutionScale,me.w*x.transmissionResolutionScale);let Te=x.getRenderTarget(),xe=x.getActiveCubeFace(),Fe=x.getActiveMipmapLevel();x.setRenderTarget(re),x.getClearColor(I),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Ce.render(V);let Be=x.toneMapping;x.toneMapping=ps;let Ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ke===!0&&oe.setGlobalState(x.clippingPlanes,G),cl(A,V,G),We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let bt=0,Ht=U.length;bt<Ht;bt++){let Ct=U[bt],Mt=Ct.object,Le=Ct.geometry,Dt=Ct.material,ot=Ct.group;if(Dt.side===Pt&&Mt.layers.test(G.layers)){let qn=Dt.side;Dt.side=pn,Dt.needsUpdate=!0,tp(Mt,V,G,Le,Dt,ot),Dt.side=qn,Dt.needsUpdate=!0,it=!0}}it===!0&&(We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re))}x.setRenderTarget(Te,xe,Fe),x.setClearColor(I,F),Ie!==void 0&&(G.viewport=Ie),x.toneMapping=Be}function cl(A,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let O=0,re=A.length;O<re;O++){let me=A[O],Te=me.object,xe=me.geometry,Fe=me.group,Be=me.material;Be.allowOverride===!0&&G!==null&&(Be=G),Te.layers.test(V.layers)&&tp(Te,U,V,xe,Be,Fe)}}function tp(A,U,V,G,O,re){A.onBeforeRender(x,U,V,G,O,re),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(x,U,V,G,A,re),O.transparent===!0&&O.side===Pt&&O.forceSinglePass===!1?(O.side=pn,O.needsUpdate=!0,x.renderBufferDirect(V,U,G,O,A,re),O.side=jn,O.needsUpdate=!0,x.renderBufferDirect(V,U,G,O,A,re),O.side=Pt):x.renderBufferDirect(V,U,G,O,A,re),A.onAfterRender(x,U,V,G,O,re)}function hl(A,U,V){U.isScene!==!0&&(U=pe);let G=Se.get(A),O=p.state.lights,re=p.state.shadowsArray,me=O.state.version,Te=Z.getParameters(A,O.state,re,U,V),xe=Z.getProgramCacheKey(Te),Fe=G.programs;G.environment=A.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(A.isMeshStandardMaterial?Rt:Bt).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",K),Fe=new Map,G.programs=Fe);let Be=Fe.get(xe);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===me)return ip(A,Te),Be}else Te.uniforms=Z.getUniforms(A),A.onBeforeCompile(Te,x),Be=Z.acquireProgram(Te,xe),Fe.set(xe,Be),G.uniforms=Te.uniforms;let Ie=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=oe.uniform),ip(A,Te),G.needsLights=Dg(A),G.lightsStateVersion=me,G.needsLights&&(Ie.ambientLightColor.value=O.state.ambient,Ie.lightProbe.value=O.state.probe,Ie.directionalLights.value=O.state.directional,Ie.directionalLightShadows.value=O.state.directionalShadow,Ie.spotLights.value=O.state.spot,Ie.spotLightShadows.value=O.state.spotShadow,Ie.rectAreaLights.value=O.state.rectArea,Ie.ltc_1.value=O.state.rectAreaLTC1,Ie.ltc_2.value=O.state.rectAreaLTC2,Ie.pointLights.value=O.state.point,Ie.pointLightShadows.value=O.state.pointShadow,Ie.hemisphereLights.value=O.state.hemi,Ie.directionalShadowMap.value=O.state.directionalShadowMap,Ie.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ie.spotShadowMap.value=O.state.spotShadowMap,Ie.spotLightMatrix.value=O.state.spotLightMatrix,Ie.spotLightMap.value=O.state.spotLightMap,Ie.pointShadowMap.value=O.state.pointShadowMap,Ie.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Be,G.uniformsList=null,Be}function np(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=xa.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function ip(A,U){let V=Se.get(A);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Ig(A,U,V,G,O){U.isScene!==!0&&(U=pe),We.resetTextureUnits();let re=U.fog,me=G.isMeshStandardMaterial?U.environment:null,Te=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:dn,xe=(G.isMeshStandardMaterial?Rt:Bt).get(G.envMap||me),Fe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!V.morphAttributes.position,it=!!V.morphAttributes.normal,bt=!!V.morphAttributes.color,Ht=ps;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=x.toneMapping);let Ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=Ct!==void 0?Ct.length:0,Le=Se.get(G),Dt=p.state.lights;if(ke===!0&&(Y===!0||A!==w)){let Tn=A===w&&G.id===S;oe.setState(G,A,Tn)}let ot=!1;G.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Dt.state.version||Le.outputColorSpace!==Te||O.isBatchedMesh&&Le.batching===!1||!O.isBatchedMesh&&Le.batching===!0||O.isBatchedMesh&&Le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Le.instancing===!1||!O.isInstancedMesh&&Le.instancing===!0||O.isSkinnedMesh&&Le.skinning===!1||!O.isSkinnedMesh&&Le.skinning===!0||O.isInstancedMesh&&Le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Le.instancingMorph===!1&&O.morphTexture!==null||Le.envMap!==xe||G.fog===!0&&Le.fog!==re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Fe||Le.vertexTangents!==Be||Le.morphTargets!==Ie||Le.morphNormals!==it||Le.morphColors!==bt||Le.toneMapping!==Ht||Le.morphTargetsCount!==Mt)&&(ot=!0):(ot=!0,Le.__version=G.version);let qn=Le.currentProgram;ot===!0&&(qn=hl(G,U,O));let Lr=!1,Yn=!1,Oa=!1,Lt=qn.getUniforms(),oi=Le.uniforms;if(Me.useProgram(qn.program)&&(Lr=!0,Yn=!0,Oa=!0),G.id!==S&&(S=G.id,Yn=!0),Lr||w!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Lt.setValue(L,"projectionMatrix",A.projectionMatrix),Lt.setValue(L,"viewMatrix",A.matrixWorldInverse);let Fn=Lt.map.cameraPosition;Fn!==void 0&&Fn.setValue(L,ne.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Yn=!0,Oa=!0)}if(O.isSkinnedMesh){Lt.setOptional(L,O,"bindMatrix"),Lt.setOptional(L,O,"bindMatrixInverse");let Tn=O.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Lt.setValue(L,"boneTexture",Tn.boneTexture,We))}O.isBatchedMesh&&(Lt.setOptional(L,O,"batchingTexture"),Lt.setValue(L,"batchingTexture",O._matricesTexture,We),Lt.setOptional(L,O,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",O._indirectTexture,We),Lt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",O._colorsTexture,We));let li=V.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&se.update(O,V,qn),(Yn||Le.receiveShadow!==O.receiveShadow)&&(Le.receiveShadow=O.receiveShadow,Lt.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(oi.envMap.value=xe,oi.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(oi.envMapIntensity.value=U.environmentIntensity),Yn&&(Lt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&Pg(oi,Oa),re&&G.fog===!0&&Q.refreshFogUniforms(oi,re),Q.refreshMaterialUniforms(oi,G,W,J,p.state.transmissionRenderTarget[A.id]),xa.upload(L,np(Le),oi,We)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(xa.upload(L,np(Le),oi,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Lt.setValue(L,"center",O.center),Lt.setValue(L,"modelViewMatrix",O.modelViewMatrix),Lt.setValue(L,"normalMatrix",O.normalMatrix),Lt.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Tn=G.uniformsGroups;for(let Fn=0,Yh=Tn.length;Fn<Yh;Fn++){let qs=Tn[Fn];Oe.update(qs,qn),Oe.bind(qs,qn)}}return qn}function Pg(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Dg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,U,V){let G=Se.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=U,Se.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let V=Se.get(A);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Lg=L.createFramebuffer();this.setRenderTarget=function(A,U=0,V=0){R=A,M=U,T=V;let G=!0,O=null,re=!1,me=!1;if(A){let xe=Se.get(A);if(xe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(xe.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(xe.__hasExternalTextures)We.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ie=A.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&Se.has(Ie)&&(A.width!==Ie.image.width||A.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);let Be=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?O=Be[U][V]:O=Be[U],re=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?O=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[V]:O=Be,z.copy(A.viewport),D.copy(A.scissor),N=A.scissorTest}else z.copy(he).multiplyScalar(W).floor(),D.copy(te).multiplyScalar(W).floor(),N=Pe;if(V!==0&&(O=Lg),Me.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&Me.drawBuffers(A,O),Me.viewport(z),Me.scissor(D),Me.setScissorTest(N),re){let xe=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,V)}else if(me){let xe=U;for(let Fe=0;Fe<A.textures.length;Fe++){let Be=Se.get(A.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,V,xe)}}else if(A!==null&&V!==0){let xe=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(A,U,V,G,O,re,me,Te=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){Me.bindFramebuffer(L.FRAMEBUFFER,xe);try{let Fe=A.textures[Te],Be=Fe.format,Ie=Fe.type;if(!De.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&V>=0&&V<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(U,V,G,O,ze.convert(Be),ze.convert(Ie),re))}finally{let Fe=R!==null?Se.get(R).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,U,V,G,O,re,me,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe)if(U>=0&&U<=A.width-G&&V>=0&&V<=A.height-O){Me.bindFramebuffer(L.FRAMEBUFFER,xe);let Fe=A.textures[Te],Be=Fe.format,Ie=Fe.type;if(!De.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,re.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(U,V,G,O,ze.convert(Be),ze.convert(Ie),0);let bt=R!==null?Se.get(R).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,bt);let Ht=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await T0(L,Ht,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,re),L.deleteBuffer(it),L.deleteSync(Ht),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,V=0){let G=Math.pow(2,-V),O=Math.floor(A.image.width*G),re=Math.floor(A.image.height*G),me=U!==null?U.x:0,Te=U!==null?U.y:0;We.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,me,Te,O,re),Me.unbindTexture()};let kg=L.createFramebuffer(),Ng=L.createFramebuffer();this.copyTextureToTexture=function(A,U,V=null,G=null,O=0,re=null){re===null&&(O!==0?(ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=O,O=0):re=0);let me,Te,xe,Fe,Be,Ie,it,bt,Ht,Ct=A.isCompressedTexture?A.mipmaps[re]:A.image;if(V!==null)me=V.max.x-V.min.x,Te=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Be=V.min.y,Ie=V.isBox3?V.min.z:0;else{let li=Math.pow(2,-O);me=Math.floor(Ct.width*li),Te=Math.floor(Ct.height*li),A.isDataArrayTexture?xe=Ct.depth:A.isData3DTexture?xe=Math.floor(Ct.depth*li):xe=1,Fe=0,Be=0,Ie=0}G!==null?(it=G.x,bt=G.y,Ht=G.z):(it=0,bt=0,Ht=0);let Mt=ze.convert(U.format),Le=ze.convert(U.type),Dt;U.isData3DTexture?(We.setTexture3D(U,0),Dt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Dt=L.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let ot=L.getParameter(L.UNPACK_ROW_LENGTH),qn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Lr=L.getParameter(L.UNPACK_SKIP_PIXELS),Yn=L.getParameter(L.UNPACK_SKIP_ROWS),Oa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie);let Lt=A.isDataArrayTexture||A.isData3DTexture,oi=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let li=Se.get(A),Tn=Se.get(U),Fn=Se.get(li.__renderTarget),Yh=Se.get(Tn.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yh.__webglFramebuffer);for(let qs=0;qs<xe;qs++)Lt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,O,Ie+qs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(U).__webglTexture,re,Ht+qs)),L.blitFramebuffer(Fe,Be,me,Te,it,bt,me,Te,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Se.has(A)){let li=Se.get(A),Tn=Se.get(U);Me.bindFramebuffer(L.READ_FRAMEBUFFER,kg),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ng);for(let Fn=0;Fn<xe;Fn++)Lt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,li.__webglTexture,O,Ie+Fn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,li.__webglTexture,O),oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tn.__webglTexture,re,Ht+Fn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tn.__webglTexture,re),O!==0?L.blitFramebuffer(Fe,Be,me,Te,it,bt,me,Te,L.COLOR_BUFFER_BIT,L.NEAREST):oi?L.copyTexSubImage3D(Dt,re,it,bt,Ht+Fn,Fe,Be,me,Te):L.copyTexSubImage2D(Dt,re,it,bt,Fe,Be,me,Te);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else oi?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Dt,re,it,bt,Ht,me,Te,xe,Mt,Le,Ct.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,re,it,bt,Ht,me,Te,xe,Mt,Ct.data):L.texSubImage3D(Dt,re,it,bt,Ht,me,Te,xe,Mt,Le,Ct):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,re,it,bt,me,Te,Mt,Le,Ct.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,re,it,bt,Ct.width,Ct.height,Mt,Ct.data):L.texSubImage2D(L.TEXTURE_2D,re,it,bt,me,Te,Mt,Le,Ct);L.pixelStorei(L.UNPACK_ROW_LENGTH,ot),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oa),re===0&&U.generateMipmaps&&L.generateMipmap(Dt),Me.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){M=0,T=0,R=null,Me.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var sm=je;sm.lights_fragment_begin=sm.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS == 3 ) && defined( RE_Direct )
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
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);var rm=[null,[1024,[38]],[2048,[52]],[2048,[20,70,250]],[3072,[22,80,330]],[4096,[24,95,420]]];var ba=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vb=new Ti(-1,1,1,-1,0,1),yf=class extends at{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},xb=new yf,Ma=class{constructor(e){this._mesh=new ve(xb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Us={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var am={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sa=class i extends ba{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new lt(r,a,{type:Vt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new lt(r,a,{type:Vt});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new lt(r,a,{type:Vt});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=am;this.highPassUniforms=zn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new st({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zn.clone(Us.uniforms),this.blendMaterial=new st({uniforms:this.copyUniforms,vertexShader:Us.vertexShader,fragmentShader:Us.fragmentShader,blending:Qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ce,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new Ma(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new st({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new st({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sa.BlurDirectionX=new be(1,0);Sa.BlurDirectionY=new be(0,1);var Uo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new be},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ae},cameraProjectionMatrixInverse:{value:new Ae},cameraWorldMatrix:{value:new Ae},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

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
		}`},Fo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},th={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function om(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=_b(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new P(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Rn(s,e,e);return r.wrapS=Jt,r.wrapT=Jt,r.needsUpdate=!0,r}function _b(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}var Oo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:bf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new be},cameraProjectionMatrixInverse:{value:new Ae},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function bf(i,e,t){let n=yb(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function yb(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new P(Math.cos(r),Math.sin(r),a))}return n}var nh=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,g=e-f,_=t-d,m,p;g>_?(m=1,p=0):(m=0,p=1);let y=g-m+h,v=_-p+h,x=g-1+2*h,b=_-1+2*h,M=l&255,T=c&255,R=this.perm[M+this.perm[T]]%12,S=this.perm[M+m+this.perm[T+p]]%12,w=this.perm[M+1+this.perm[T+1]]%12,z=.5-g*g-_*_;z<0?n=0:(z*=z,n=z*z*this._dot(this.grad3[R],g,_));let D=.5-y*y-v*v;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[S],y,v));let N=.5-x*x-b*b;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[w],x,b)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,g=(h+u+f)*d,_=h-g,m=u-g,p=f-g,y=e-_,v=t-m,x=n-p,b,M,T,R,S,w;y>=v?v>=x?(b=1,M=0,T=0,R=1,S=1,w=0):y>=x?(b=1,M=0,T=0,R=1,S=0,w=1):(b=0,M=0,T=1,R=1,S=0,w=1):v<x?(b=0,M=0,T=1,R=0,S=1,w=1):y<x?(b=0,M=1,T=0,R=0,S=1,w=1):(b=0,M=1,T=0,R=1,S=1,w=0);let z=y-b+d,D=v-M+d,N=x-T+d,I=y-R+2*d,F=v-S+2*d,B=x-w+2*d,J=y-1+3*d,W=v-1+3*d,j=x-1+3*d,ae=h&255,he=u&255,te=f&255,Pe=this.perm[ae+this.perm[he+this.perm[te]]]%12,Ze=this.perm[ae+b+this.perm[he+M+this.perm[te+T]]]%12,ke=this.perm[ae+R+this.perm[he+S+this.perm[te+w]]]%12,Y=this.perm[ae+1+this.perm[he+1+this.perm[te+1]]]%12,$=.6-y*y-v*v-x*x;$<0?s=0:($*=$,s=$*$*this._dot3(this.grad3[Pe],y,v,x));let ne=.6-z*z-D*D-N*N;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[Ze],z,D,N));let ge=.6-I*I-F*F-B*B;ge<0?a=0:(ge*=ge,a=ge*ge*this._dot3(this.grad3[ke],I,F,B));let pe=.6-J*J-W*W-j*j;return pe<0?o=0:(pe*=pe,o=pe*pe*this._dot3(this.grad3[Y],J,W,j)),32*(s+r+a+o)}noise4d(e,t,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,g,_=(e+t+n+s)*l,m=Math.floor(e+_),p=Math.floor(t+_),y=Math.floor(n+_),v=Math.floor(s+_),x=(m+p+y+v)*c,b=m-x,M=p-x,T=y-x,R=v-x,S=e-b,w=t-M,z=n-T,D=s-R,N=S>w?32:0,I=S>z?16:0,F=w>z?8:0,B=S>D?4:0,J=w>D?2:0,W=z>D?1:0,j=N+I+F+B+J+W,ae=a[j][0]>=3?1:0,he=a[j][1]>=3?1:0,te=a[j][2]>=3?1:0,Pe=a[j][3]>=3?1:0,Ze=a[j][0]>=2?1:0,ke=a[j][1]>=2?1:0,Y=a[j][2]>=2?1:0,$=a[j][3]>=2?1:0,ne=a[j][0]>=1?1:0,ge=a[j][1]>=1?1:0,pe=a[j][2]>=1?1:0,Xe=a[j][3]>=1?1:0,Ot=S-ae+c,L=w-he+c,_t=z-te+c,Ve=D-Pe+c,De=S-Ze+2*c,Me=w-ke+2*c,yt=z-Y+2*c,Se=D-$+2*c,We=S-ne+3*c,Bt=w-ge+3*c,Rt=z-pe+3*c,C=D-Xe+3*c,E=S-1+4*c,H=w-1+4*c,Z=z-1+4*c,Q=D-1+4*c,q=m&255,Ee=p&255,oe=y&255,ye=v&255,Ce=o[q+o[Ee+o[oe+o[ye]]]]%32,se=o[q+ae+o[Ee+he+o[oe+te+o[ye+Pe]]]]%32,de=o[q+Ze+o[Ee+ke+o[oe+Y+o[ye+$]]]]%32,Ne=o[q+ne+o[Ee+ge+o[oe+pe+o[ye+Xe]]]]%32,ze=o[q+1+o[Ee+1+o[oe+1+o[ye+1]]]]%32,ue=.6-S*S-w*w-z*z-D*D;ue<0?h=0:(ue*=ue,h=ue*ue*this._dot4(r[Ce],S,w,z,D));let Oe=.6-Ot*Ot-L*L-_t*_t-Ve*Ve;Oe<0?u=0:(Oe*=Oe,u=Oe*Oe*this._dot4(r[se],Ot,L,_t,Ve));let k=.6-De*De-Me*Me-yt*yt-Se*Se;k<0?f=0:(k*=k,f=k*k*this._dot4(r[de],De,Me,yt,Se));let ee=.6-We*We-Bt*Bt-Rt*Rt-C*C;ee<0?d=0:(ee*=ee,d=ee*ee*this._dot4(r[Ne],We,Bt,Rt,C));let le=.6-E*E-H*H-Z*Z-Q*Q;return le<0?g=0:(le*=le,g=le*le*this._dot4(r[ze],E,H,Z,Q)),27*(h+u+f+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Bo=class i extends ba{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=om(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new lt(this.width,this.height,{type:Vt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new st({defines:Object.assign({},Uo.defines),uniforms:zn.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,blending:hn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new mo,this.normalMaterial.blending=hn,this.pdMaterial=new st({defines:Object.assign({},Oo.defines),uniforms:zn.clone(Oo.uniforms),vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new st({defines:Object.assign({},Fo.defines),uniforms:zn.clone(Fo.uniforms),vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader,blending:hn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new st({uniforms:zn.clone(Us.uniforms),vertexShader:Us.vertexShader,fragmentShader:Us.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Eo,blendDst:pr,blendEquation:Jn,blendSrcAlpha:wo,blendDstAlpha:pr,blendEquationAlpha:Jn}),this.blendMaterial=new st({uniforms:zn.clone(th.uniforms),vertexShader:th.vertexShader,fragmentShader:th.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ua,blendSrc:Eo,blendDst:pr,blendEquation:Jn,blendSrcAlpha:wo,blendDstAlpha:pr,blendEquationAlpha:Jn}),this._fsQuad=new Ma(null),this._originalClearColor=new ce,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new cs,this.depthTexture.format=Ns,this.depthTexture.type=ks,this.normalRenderTarget=new lt(this.width,this.height,{minFilter:kt,magFilter:kt,type:Vt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=bf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=hn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=hn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=hn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=hn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=hn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new nh,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Rn(s,e,e,fn,ei);return r.wrapS=Jt,r.wrapT=Jt,r.needsUpdate=!0,r}};Bo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Mf={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new be(1/1024,1/512)}},vertexShader:`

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

		}`};var Yt={uDetail:{value:null},uZeit:{value:0},uRand:{value:.35},uSturm:{value:new $e(0,0,99999,0)}},bb="1.0,14.0,8.0,9.0,5.0,3.0,0.7,1.0,0.7,0.35,0.55,0.9,1.1,0.33,0.5,0.6,5.0",Mb="1.0,7.0,6.0,7.0,5.0,3.0,3.0,1.0,1.0,1.0,1.0,2.0,2.0,1.0,1.0,1.0,1.0",Sb=`
attribute vec4 farbe;
attribute vec2 stoff;
flat varying int vStoff;
varying float vGlut;
varying vec4 vFarbe;
varying vec3 vOrt;
varying vec3 vOrtN;
varying vec3 vTx;
varying vec3 vTy;
`,wb=`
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
const float DICHTE[17] = float[17](${bb});
const float FEIN[17] = float[17](${Mb});
`;function Eb(i,{fein:e=!1,wind:t=0,blitz:n=!1,bild:s=null,schuh:r=!1,lack:a=!1}={}){i.onBeforeCompile=l=>{l.uniforms.uDetail=Yt.uDetail,l.uniforms.uZeit=Yt.uZeit,l.uniforms.uRand=Yt.uRand,s&&(l.uniforms.uBild={value:s}),n&&(l.uniforms.uBlitz=i.userData.blitz||(i.userData.blitz={value:new $e(1,1,1,0)})),r&&(l.uniforms.uSchuh=i.userData.schuh||(i.userData.schuh={value:new $e(1,1,1,0)})),a&&(l.uniforms.uLack=i.userData.lack||(i.userData.lack={value:new $e(1,1,1,-1)})),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${Sb}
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
${wb}${n?"uniform vec4 uBlitz;":""}${r?"uniform vec4 uSchuh;":""}${a?"uniform vec4 uLack;":""}${s?"uniform sampler2D uBild; varying vec2 vBild;":""}`).replace("#include <map_fragment>",`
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
        ${a?`if (uLack.a >= 0.0) {
          float hell = dot(diffuseColor.rgb, vec3(0.35, 0.5, 0.15));
          float m = 1.0;
          vec3 zweit = uLack.rgb * 0.25;
          if (uLack.a > 3.5) m = step(0.5, fract((vOrt.z + vOrt.y) * 9.0));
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
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>`stoff-${e}-${t}-${n}-${!!s}-${r}-${a}`,i}function Ri(i={}){let e=new cn({color:16777215,roughness:1,metalness:1,transparent:!!i.durchsichtig,opacity:i.deck??1,side:i.beidseitig?Pt:jn});return e.envMapIntensity=i.umgebung??.8,Eb(e,i)}function ih(i){return i.attributes.color&&(i.setAttribute("farbe",i.attributes.color),i.deleteAttribute("color")),i.attributes.uv&&(i.setAttribute("stoff",i.attributes.uv),i.deleteAttribute("uv")),i.attributes.uv1&&(i.setAttribute("bildort",i.attributes.uv1),i.deleteAttribute("uv1")),i}var sh=18,Tb=[.55,.92,.62,.5,.52,.34,.78,.9,.94,.9,.74,.95,.72,.92,.5,.97,.24,.1],Ab=[0,.5,.35,1.2,.9,.35,1.5,2.6,.8,1.2,2.6,3.4,2,3.2,3.4,1.7,3.2,1.6],Rb="out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Cb=`precision highp float;precision highp int;in vec2 vU;out vec4 aus;const int uL=SCHICHT;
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
aus=vec4(h,al,ra,1.0);}`,zb=`precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uM;uniform float uK,uR,uG;
float hh(ivec2 p){int g=int(uG);return texelFetch(uM,ivec2((p.x+g)%g,(p.y+g)%g),0).r;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 m=texelFetch(uM,p,0);vec2 d=vec2(hh(p+ivec2(1,0))-hh(p-ivec2(1,0)),hh(p+ivec2(0,1))-hh(p-ivec2(0,1)))*uK*uG/256.0;vec3 n=normalize(vec3(-d,1.0));
aus=vec4(n.xy*0.5+0.5,clamp(m.g*0.7059,0.0,1.0),clamp(uR+m.b,0.04,1.0));}`,Ib=`precision highp float;precision highp int;in vec2 vU;out vec4 aus;uniform float uZ;
uvec3 mi(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 z3(ivec3 c,int n){c=ivec3(((c.x%n)+n)%n,((c.y%n)+n)%n,((c.z%n)+n)%n);return vec3(mi(uvec3(c)+uint(n)*17u))/4294967295.0;}
float pn(vec3 u,int n){vec3 p=u*float(n),i=floor(p),f=p-i,q=f*f*f*(f*(f*6.0-15.0)+10.0);ivec3 c=ivec3(i);float s[8];for(int k=0;k<8;k++){ivec3 o=ivec3(k&1,(k>>1)&1,k>>2);s[k]=dot(z3(c+o,n)*2.0-1.0,f-vec3(o));}
return 0.5+0.62*mix(mix(mix(s[0],s[1],q.x),mix(s[2],s[3],q.x),q.y),mix(mix(s[4],s[5],q.x),mix(s[6],s[7],q.x),q.y),q.z);}
float wo(vec3 u,int n){vec3 p=u*float(n),i=floor(p),f=p-i;float a=9.0;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 d=vec3(x,y,z)+z3(ivec3(i)+ivec3(x,y,z),n)-f;a=min(a,dot(d,d));}return 1.0-min(1.0,sqrt(a));}
void main(){vec3 p=vec3(vU,uZ);float a=wo(p,4)*0.6+wo(p,8)*0.27+wo(p,16)*0.13,b=pn(p,3)*0.55+pn(p,6)*0.28+pn(p,12)*0.17;float c=wo(p,8)*0.55+wo(p,16)*0.3+wo(p,32)*0.15;float m=mix(b,a,0.55)*1.25-0.12;aus=vec4(clamp((m-0.31)*2.7,0.0,1.0),clamp((c-0.2)*1.9,0.0,1.0),clamp((b-0.33)*2.9,0.0,1.0),1.0);}`,Wi=(i,e)=>new st({glslVersion:ko,vertexShader:Rb,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ci=null;function lm(){return Ci||(Ci={s:new Ei,k:new Ti(-1,1,1,-1,0,1),n:new ve(new Vn(2,2))},Ci.n.frustumCulled=!1,Ci.s.add(Ci.n)),Ci}function Pb(i,e,t){let n=i.getRenderTarget();lm().n.material=e,i.setRenderTarget(t),i.compile(Ci.s,Ci.k),i.setRenderTarget(n)}function di(i,e,t,n=0){lm();let s=i.getRenderTarget(),r=i.autoClear,a=i.shadowMap.autoUpdate;i.autoClear=!1,i.shadowMap.autoUpdate=!1,Ci.n.material=e,i.setRenderTarget(t,n),i.render(Ci.s,Ci.k),i.setRenderTarget(s),i.autoClear=r,i.shadowMap.autoUpdate=a}function cm(i,e=1024){let t=new lt(e,e,{type:Vt,depthBuffer:!1,minFilter:kt,magFilter:kt}),n=new Qa(e,e,sh,{depthBuffer:!1}),s=n.texture;Object.assign(s,{wrapS:Jt,wrapT:Jt,minFilter:Cn,magFilter:qt,generateMipmaps:!1,anisotropy:Math.min(e>=1024?16:8,i.capabilities.getMaxAnisotropy())});let r=Array.from({length:sh},(o,l)=>Wi(Cb.replace("SCHICHT",l),{})),a=Wi(zb,{uM:{value:t.texture},uK:{value:0},uR:{value:0},uG:{value:e}});for(let o of[...r,a])Pb(i,o,t);for(let o=0;o<sh;o++)a.uniforms.uK.value=Ab[o],a.uniforms.uR.value=Tb[o],di(i,r[o],t),s.generateMipmaps=o===sh-1,di(i,a,n,o);t.dispose();for(let o of r)o.dispose();return a.dispose(),s.weg=()=>n.dispose(),s}var Sf=null;function hm(i){if(Sf)return Sf;let e=64,t=new to(e,e,e,{depthBuffer:!1});Object.assign(t.texture,{wrapS:Jt,wrapT:Jt,wrapR:Jt,minFilter:qt,magFilter:qt});let n=Wi(Ib,{uZ:{value:0}});for(let s=0;s<e;s++)n.uniforms.uZ.value=(s+.5)/e,di(i,n,t,s);return n.dispose(),Sf=t.texture}var rh={niedrig:{skala:.85,schatten:1,sicht:220,gras:4500,texturen:256,kanten:"fxaa",nachbearbeitung:!1,partikel:.5,verdeckung:!1,figuren:1,detail:.9,himmel:0,strahlen:!1,spiegel:!1},mittel:{skala:1,schatten:2,sicht:340,gras:14e3,texturen:512,kanten:"msaa",nachbearbeitung:!0,partikel:.8,verdeckung:!1,figuren:2,detail:1.4,himmel:1,strahlen:!1,spiegel:!1},hoch:{skala:1,schatten:3,sicht:520,gras:4e4,texturen:1024,kanten:"msaa",nachbearbeitung:!0,partikel:1.1,verdeckung:!1,figuren:2,detail:2,himmel:1,strahlen:!0,spiegel:!1},episch:{skala:1,schatten:4,sicht:760,gras:9e4,texturen:1024,kanten:"msaa",nachbearbeitung:!0,partikel:1.4,verdeckung:!0,figuren:3,detail:3,himmel:2,strahlen:!0,spiegel:!1},maximal:{skala:1,schatten:5,sicht:1100,gras:26e4,texturen:2048,kanten:"msaa8",nachbearbeitung:!0,partikel:2,verdeckung:!0,figuren:4,detail:5,himmel:3,strahlen:!0,spiegel:!0}},um=4,Db={stufe:"maximal",fenster:"fenster",vsync:!0,grenze:0,automatik:!1,sensX:.188,sensY:.188,sensZiel:1,sensFern:1,sensBau:1.2,sensUmbau:1.7,umbauLos:!1,umkehren:!1,blickfeld:80,tasten:{},gesamt:.7,effekte:1,musik:.5,fps:!1,schwere:0,modus:"krone",privat:!0},fm="sturmkrone.einstellungen",wa=null;function Ye(){if(wa)return wa;let i={};try{i=JSON.parse(localStorage.getItem(fm))||{}}catch{}return i.fassung!==um&&(i=i.fassung===3?{...i,modus:"krone"}:Object.fromEntries(["gesamt","effekte","musik","fps","fenster","privat"].filter(e=>e in i).map(e=>[e,i[e]]))),wa={...rh.maximal,...Db,...i,fassung:um},wa.neu=!i.stufe,wa}function Fs(i){Object.assign(Ye(),i);let{neu:e,...t}=wa;localStorage.setItem(fm,JSON.stringify(t))}function ah(i){Fs({...rh[i],stufe:i})}var wf=i=>2*Math.atan(Math.tan(i*Math.PI/360)*9/16)*180/Math.PI;var Lb="precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB;bool gut(vec3 c){return c.r>=0.0&&c.g>=0.0&&c.b>=0.0&&c.r<1e4&&c.g<1e4&&c.b<1e4;}void main(){vec3 c=texture(uB,vU).rgb;if(!gut(c)){vec2 p=1.0/vec2(textureSize(uB,0));c=vec3(0.0);for(int i=0;i<8;i++){float w=float(i)*0.7854;vec3 q=textureLod(uB,vU+vec2(cos(w),sin(w))*p*2.5,0.0).rgb;if(gut(q)){c=q;break;}}}aus=vec4(min(c,vec3(60.0)),1.0);}",kb="precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB,uT;uniform vec2 uS;uniform float uA;void main(){float d=texture(uT,vU).r;vec2 q=vU-uS;q.x*=uA;vec3 c=min(texture(uB,vU).rgb,vec3(3.0));float m=step(0.99999,d)*exp(-dot(q,q)*7.0);aus=vec4(c*c*m*0.5,1.0);}",Nb="precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB;uniform vec2 uS;uniform float uN;void main(){vec2 d=(uS-vU)*uN/16.0;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));vec3 c=vec3(0.0);float g=0.0;for(int i=0;i<16;i++){float w=exp(-float(i)*0.09);c+=texture(uB,vU+d*(float(i)+j)).rgb*w;g+=w;}aus=vec4(c/g,1.0);}",Ub=`precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB,uL;uniform vec2 uP;uniform float uStr,uSchaerfe,uFarbe;
vec3 ton(vec3 c){float x=min(c.r,min(c.g,c.b));float o=x<0.08?x-6.25*x*x:0.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<0.76)return c;float d=0.24;float n=1.0-d*d/(p+d-0.76);c*=n/p;float g=1.0-1.0/(0.15*(p-n)+1.0);return mix(c,vec3(n),g);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.0)),vec3(0.41667))-0.055,step(0.0031308,c));}
void main(){vec3 c=texture(uB,vU).rgb;if(uSchaerfe>0.0){vec3 a=texture(uB,vU+vec2(uP.x,0)).rgb,b=texture(uB,vU-vec2(uP.x,0)).rgb,d=texture(uB,vU+vec2(0,uP.y)).rgb,e=texture(uB,vU-vec2(0,uP.y)).rgb;vec3 lo=min(c,min(min(a,b),min(d,e))),ho=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.0-a-b-d-e)*uSchaerfe,lo,ho);}
c+=texture(uL,vU).rgb*uStr;c=srgb(ton(c));if(uFarbe>0.0){float l=dot(c,vec3(0.2126,0.7152,0.0722));c=mix(vec3(l),c,1.0+0.1*uFarbe);c=mix(c,c*c*(3.0-2.0*c),0.2*uFarbe);c*=mix(vec3(0.97,0.99,1.05),vec3(1.03,1.0,0.965),smoothstep(0.1,0.75,l));vec2 q=vU-0.5;c*=1.0-dot(q,q)*0.16*uFarbe;}
float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));aus=vec4(clamp(c+(r-0.5)/255.0,0.0,1.0),1.0);}`,oh=class{constructor(e){let t=this.r=new Qc({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});t.toneMapping=dc,t.shadowMap.type=ic,t.info.autoReset=!1;let n=t.getContext().getExtension("WEBGL_debug_renderer_info");this.karte=n?String(t.getContext().getParameter(n.UNMASKED_RENDERER_WEBGL)):"";let s=Ye();s.neu&&(ah(/swiftshader|llvmpipe|basic render/i.test(this.karte)?"niedrig":/intel|uhd|iris|vega \d+ |radeon\(tm\) graphics/i.test(this.karte)?"mittel":"maximal"),s.neu=!1);let r={uB:{value:null}};this.m={kopie:Wi(Lb,{uB:{value:null}}),maske:Wi(kb,{...r,uT:{value:null},uS:{value:new be},uA:{value:1}}),strahl:Wi(Nb,{uB:{value:null},uS:{value:new be},uN:{value:.5}}),ende:Wi(Ub,{uB:{value:null},uL:{value:null},uP:{value:new be},uStr:{value:0},uSchaerfe:{value:0},uFarbe:{value:1}}),fxaa:new st({uniforms:zn.clone(Mf.uniforms),vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:Mf.fragmentShader,depthTest:!1,depthWrite:!1,toneMapped:!1})},this.auto=1,this.lang=0,addEventListener("resize",()=>this.groesse()),this.anwenden()}anwenden(){let e=Ye();this.texgr!==e.texturen&&(Yt.uDetail.value?.weg?.(),Yt.uDetail.value=cm(this.r,e.texturen),this.texgr=e.texturen),this.r.shadowMap.enabled=e.schatten>0,this.auto=1,this.groesse()}weg(){for(let e of["ziel","rein","a","b","l1","l2"])this[e]?.depthTexture?.dispose(),this[e]?.dispose(),this[e]=null;this.glanz?.dispose(),this.eck?.dispose(),this.glanz=this.eck=this.szene=null}groesse(){this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)*Ye().skala*this.auto),this.r.setSize(innerWidth,innerHeight,!1),this.weg()}aufbauen(e,t){this.weg();let n=Ye(),s=this.r.getDrawingBufferSize(Fb),r=s.x,a=s.y,o={type:Vt,depthBuffer:!1};this.szene=e,this.kamera=t,this.einfach=!n.nachbearbeitung&&!n.verdeckung&&!n.strahlen&&n.kanten==="aus",!this.einfach&&(this.ziel=new lt(r,a,{type:Vt,samples:{msaa:4,msaa8:8}[n.kanten]||0,depthTexture:new cs(r,a,Ai)}),this.a=new lt(r,a,o),this.l1=new lt(r>>1,a>>1,o),this.l2=new lt(r>>1,a>>1,o),n.kanten==="fxaa"&&(this.b=new lt(r,a,{depthBuffer:!1})),n.verdeckung&&(this.rein=new lt(r,a,o),this.eck=new Bo(e,t,r,a),this.eck.setGBuffer(this.ziel.depthTexture,void 0),this.eck.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:n.kanten==="msaa8"?24:16}),this.eck.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16}),this.eck.gtaoMaterial.needsUpdate=this.eck.pdMaterial.needsUpdate=!0),n.nachbearbeitung&&(this.glanz=new Sa(new be(r,a),.2,.6,1.02)))}async vorbereiten(e,t){if(!this.r.extensions.has("KHR_parallel_shader_compile"))return;this.aufbauen(e,t),this.r.setRenderTarget(this.ziel||null);let n=this.r.compileAsync(e,t);this.r.setRenderTarget(null),await Promise.race([n,new Promise(s=>setTimeout(s,15e3))])}sonne(){let e=this.szene.userData.sonne,t=this.kamera;if(!e)return 0;t.getWorldDirection(Ho);let n=Ho.dot(e);return n<.12?0:(Ho.copy(t.position).addScaledVector(e,500).project(t),this.m.maske.uniforms.uS.value.set(Ho.x*.5+.5,Ho.y*.5+.5),this.m.strahl.uniforms.uS.value.copy(this.m.maske.uniforms.uS.value),Math.min(1,(n-.12)*1.8))}zeichnen(e,t,n){let s=innerWidth/innerHeight,r=this.r,a=Ye(),o=this.m;if(t.aspect!==s&&(t.aspect=s,t.updateProjectionMatrix()),(e!==this.szene||t!==this.kamera)&&this.aufbauen(e,t),r.info.reset(),this.einfach)r.render(e,t);else{r.setRenderTarget(this.ziel),r.render(e,t),r.setRenderTarget(null),o.kopie.uniforms.uB.value=this.ziel.texture,di(r,o.kopie,this.rein||this.a),this.eck&&this.eck.render(r,this.a,this.rein),this.glanz&&this.glanz.render(r,null,this.a,n,!1);let l=a.strahlen?this.sonne():0;if(l){o.maske.uniforms.uB.value=(this.rein||this.a).texture,o.maske.uniforms.uT.value=this.ziel.depthTexture,o.maske.uniforms.uA.value=s,di(r,o.maske,this.l1);for(let h of[.32,.6])o.strahl.uniforms.uB.value=this.l1.texture,o.strahl.uniforms.uN.value=h,di(r,o.strahl,this.l2),[this.l1,this.l2]=[this.l2,this.l1]}let c=o.ende.uniforms;c.uB.value=this.a.texture,c.uL.value=this.l1.texture,c.uStr.value=l*.34,c.uP.value.set(1/this.a.width,1/this.a.height),c.uSchaerfe.value=a.nachbearbeitung?.1:0,c.uFarbe.value=a.nachbearbeitung?1:0,di(r,o.ende,this.b),this.b&&(o.fxaa.uniforms.tDiffuse.value=this.b.texture,o.fxaa.uniforms.resolution.value.copy(c.uP.value),di(r,o.fxaa,null))}a.automatik&&(this.lang+=(n>1/32?1:n<1/50?-.4:0)-this.lang*.01,this.lang>45&&this.auto>.6?(this.auto=Math.max(.6,this.auto-.1),this.lang=0,this.groesse()):this.lang<-120&&this.auto<1&&(this.auto=Math.min(1,this.auto+.05),this.lang=0,this.groesse()),this.lang=Math.max(-130,this.lang))}},Fb=new be,Ho=new P;function Os(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.von=(n,s)=>n+(s-n)*t(),t.ganz=n=>Math.floor(t()*n),t.aus=n=>n[Math.floor(t()*n.length)],t.gewicht=n=>{let s=0;for(let a of n)s+=a[1];let r=t()*s;for(let a of n)if((r-=a[1])<=0)return a[0];return n[n.length-1][0]},t}function $i(i){let e=(s,r)=>{let a=Math.imul(s,374761393)+Math.imul(r,668265263)+Math.imul(i,144665);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},t=s=>s*s*(3-2*s),n=(s,r)=>{let a=Math.floor(s),o=Math.floor(r),l=t(s-a),c=t(r-o),h=e(a,o),u=e(a+1,o),f=e(a,o+1),d=e(a+1,o+1);return h+(u-h)*l+(f-h)*c+(h-u-f+d)*l*c};return(s,r,a=4)=>{let o=0,l=.5,c=0;for(let h=0;h<a;h++)o+=n(s,r)*l,c+=l,l*=.5,s=s*2.03+17.1,r=r*2.03-9.7;return o/c}}var dm=[[-2,0,-.12,2,3,.12]],pm=[[-2,0,-.12,-.8,3,.12],[.8,0,-.12,2,3,.12],[-.8,0,-.12,.8,.95,.12],[-.8,2.25,-.12,.8,3,.12],[-.8,.95,-.02,.8,2.25,.02,"glas"]],mm=[[-2,0,-.12,-.65,3,.12],[.65,0,-.12,2,3,.12],[-.65,2.3,-.12,.65,3,.12]],lh=[[-2,-.2,-2,2,0,2]],ch=[[-2,0,-2,2,3,2,"rampe"]],ti=(i,e)=>[[-i,0,-i,i,e,i,"rund"]],gm={},gt=(i,e,t,n,s={})=>{gm[i]={name:i,hp:e,stoff:t,formen:n,...s}};for(let[i,e,t]of[["putz","stein",260],["ziegel","stein",320],["holz","holz",200],["blech","metall",380]])gt("wand_"+i,t,e,dm,{traeger:"wand"}),gt("fenster_"+i,t*.8,e,pm,{traeger:"wand"}),gt("tuer_"+i,t*.8,e,mm,{traeger:"wand"}),gt("giebel_"+i,t*.6,e,[[-2,0,-.12,2,1.5,.12],[0,1.5,-.12,2,3,.12]],{traeger:"wand"});gt("tor_blech",300,"metall",[[-2,0,-.12,-1.6,3,.12],[1.6,0,-.12,2,3,.12],[-1.6,2.6,-.12,1.6,3,.12]]);gt("schaufenster",220,"stein",[[-2,0,-.12,-1.7,3,.12],[1.7,0,-.12,2,3,.12],[-1.7,0,-.12,1.7,.5,.12],[-1.7,2.4,-.12,1.7,3,.12],[-1.7,.5,-.02,1.7,2.4,.02,"glas"]]);gt("boden_holz",240,"holz",lh);gt("boden_beton",420,"stein",lh);gt("boden_gras",420,"stein",lh);gt("boden_fliese",320,"stein",lh);gt("treppe",220,"holz",ch);for(let i of["rot","blau"])gt("dach_"+i,180,"stein",ch);gt("dach_blech",240,"metall",ch);gt("bruestung",160,"stein",[[-2,0,-.12,2,1,.12]]);var Ef={holz:{hp:150,start:80,kosten:10,zeit:3},stein:{hp:300,start:90,kosten:10,zeit:9},metall:{hp:500,start:100,kosten:10,zeit:16}},Bs=["wand","boden","rampe","dach"],gs=["holz","stein","metall"];for(let i of gs){let e=Ef[i].hp;gt("s_wand_"+i,e,i,dm,{bau:"wand"}),gt("s_tuer_"+i,e*.9,i,mm,{bau:"wand"}),gt("s_fenster_"+i,e*.9,i,pm.slice(0,4),{bau:"wand"}),gt("s_boden_"+i,e,i,[[-2,-.14,-2,2,0,2]],{bau:"boden"}),gt("s_rampe_"+i,e,i,ch,{bau:"rampe"}),gt("s_dach_"+i,e,i,[[-2,0,-2,2,1.5,2,"spitze"]],{bau:"dach"})}for(let[i,e,t,n]of[["eiche",.32,5,260],["ahorn",.34,6,280],["herbst",.3,5,240],["birke",.18,6,160],["tanne",.3,7,240],["fichte",.38,9,320],["palme",.25,6,180]])gt("baum_"+i,n,"holz",ti(e,t),{natur:!0});gt("fels_gross",420,"stein",[[-1.4,0,-1.2,1.4,2.4,1.2,"rund"]],{natur:!0});gt("fels_mittel",260,"stein",ti(.85,1.15),{natur:!0});gt("fels_klein",90,"stein",ti(.4,.45),{natur:!0});gt("busch_rund",40,"holz",[],{natur:!0,deckung:!0});gt("busch_beere",40,"holz",[],{natur:!0,deckung:!0});gt("blumen",1,"holz",[],{zier:!0});gt("gras",1,"holz",[],{zier:!0});var Qt=(i,e,t)=>[[-i,0,-t,i,e,t]];for(let[i,e,t,n]of[["zaun",60,"holz",[[-2,0,-.08,2,1.1,.08]]],["lattenzaun",50,"holz",[[-2,0,-.06,2,1,.06]]],["laterne",160,"metall",ti(.14,4)],["bank",80,"holz",Qt(.9,.5,.28)],["muelltonne",80,"metall",ti(.34,1.05)],["hydrant",120,"metall",ti(.2,.8)],["briefkasten",50,"holz",Qt(.13,1.35,.3)],["container",900,"metall",Qt(1.22,2.75,3)],["silo",900,"metall",ti(2.25,10.2)],["fass",70,"metall",ti(.31,.88)],["kiste",90,"holz",Qt(.5,1,.5)],["palette",40,"holz",Qt(.6,.15,.6)],["heuballen",120,"holz",Qt(.66,1.4,.66)],["windmuehle",1200,"stein",ti(2.8,11)],["zapfsaeule",200,"metall",Qt(.45,1.95,.32)],["tankdach",900,"metall",[[-6,4.7,-4,6,5.3,4],[-3.72,0,-.22,-3.28,4.7,.22],[3.28,0,-.22,3.72,4.7,.22]]],["schild_ort",60,"holz",Qt(1.4,2.3,.1)],["sofa",90,"holz",Qt(1.1,.6,.45)],["tisch",70,"holz",[[-.8,.7,-.47,.8,.79,.47]]],["stuhl",30,"holz",Qt(.22,.48,.22)],["bett",120,"holz",Qt(.85,.62,1.05)],["regal",100,"holz",Qt(.82,2,.2)],["kueche",160,"holz",Qt(1.22,.93,.32)],["kuehlschrank",180,"metall",Qt(.4,1.9,.35)],["steg",200,"holz",[[-1.2,-.12,-2,1.2,.04,2]]],["boot",150,"holz",Qt(.7,.5,1.7)],["sonnenschirm",40,"holz",ti(.06,2.4)],["liege",40,"holz",Qt(.32,.38,.9)],["wachturm",400,"holz",[[-1.6,2.92,-1.6,1.6,3.08,1.6],[-1.8,5.38,-1.8,1.8,5.52,1.8],[-1.5,0,-1.5,-1.3,5.4,-1.3],[1.3,0,-1.5,1.5,5.4,-1.3],[-1.5,0,1.3,-1.3,5.4,1.5],[1.3,0,1.3,1.5,5.4,1.5]]],["schornstein",1500,"stein",ti(1.4,17.8)],["tank_gross",900,"metall",Qt(1.5,3.7,2.5)],["maschine",400,"metall",Qt(1.1,1.7,.7)],["reaktor",3e3,"metall",ti(2.4,6.4)],["serverschrank",220,"metall",Qt(.4,2.1,.45)],["brunnen_krone",1500,"stein",[[-3.2,0,-3.2,3.2,.75,3.2,"rund"],[-.5,0,-.5,.5,4,.5,"rund"]]],["leuchte",40,"metall",[]],["schaltpult",220,"metall",Qt(1.22,.95,.42)],["rohrwand",200,"metall",[]],["glastank",260,"metall",ti(.8,2.75)],["tor_bunker",1500,"stein",[[-2.6,0,-.45,-2,4.1,.45],[2,0,-.45,2.6,4.1,.45],[-2.6,3.4,-.45,2.6,4.1,.45]]],["kapsel_fahrzeug",99999,"metall",[]],["windfluegel",99999,"holz",[]]])gt(i,e,t,n,{ding:!0});var zt=Object.values(gm);zt.forEach((i,e)=>{i.nr=e});var Xi=Object.fromEntries(zt.map(i=>[i.name,i.nr]));function Vo(i,e,t){let n=(t%4+4)%4;return n===0?[i,e]:n===1?[e,-i]:n===2?[-i,-e]:[-e,i]}var tt=512,ni=4,vt=tt*2/ni+1,uh=-1e3,Hs=[{id:"kronstadt",name:"Kronstadt",x:0,z:0,r:84,y:6,beute:1.25,grund:"stadt"},{id:"lindenhain",name:"Lindenhain",x:-220,z:72,r:72,y:6,beute:1,grund:"wiese"},{id:"fluesterwald",name:"Fl\xFCsterwald",x:-190,z:-190,r:92,y:null,beute:.8,grund:"wald"},{id:"stahlwerk",name:"Stahlwerk Nord",x:130,z:-280,r:74,y:6,beute:1.2,grund:"beton"},{id:"muschelbucht",name:"Muschelbucht",x:320,z:210,r:70,y:3,beute:.9,grund:"sand"},{id:"sturmspitze",name:"Sturmspitze",x:-60,z:-350,r:90,y:null,beute:.9,grund:"berg"},{id:"goldacker",name:"Goldacker",x:60,z:260,r:80,y:6,beute:.9,grund:"acker"},{id:"tanke",name:"Tanke 7",x:180,z:60,r:34,y:6,beute:.9,grund:"beton"},{id:"spiegelsee",name:"Spiegelsee",x:-130,z:230,r:62,y:null,beute:.8,grund:"ufer"},{id:"altwerk",name:"Altwerk",x:300,z:-80,r:62,y:6,beute:1.15,grund:"beton"},{id:"anlage",name:"Anlage Null",x:-100,z:-76,r:24,y:6,beute:1.8,grund:"wald",geheim:!0}],Gt={x0:-120,z0:-96,x1:-80,z1:-56,tief:-6,oben:6},pi=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ob={r:44,y:6},Bb=[{id:"arena",name:"Kronenarena",x:0,z:0,r:60,y:6,beute:1.2,grund:"arena"}],hh=class{constructor(e,t="insel"){if(this.saat=e,this.art=t,this.h=new Float32Array(vt*vt),t==="arena")return this.arena($i(e+1),$i(e+2));let n=$i(e+1),s=$i(e+2),r=$i(e+3);for(let a=0;a<vt;a++)for(let o=0;o<vt;o++){let l=o*ni-tt,c=a*ni-tt,h=Math.atan2(c,l),u=Math.hypot(l,c),f=420+46*(s(Math.cos(h)*2.2+5,Math.sin(h)*2.2+5)-.5)*2,d=1-pi(f-46,f+30,u),g=5.5+(n(l/130+9,c/130+4)-.42)*22+(r(l/34,c/34,3)-.5)*2.4,_=Math.hypot(l+60,c+350),m=1-Math.abs(s(l/70+3,c/70,4)-.5)*2;g+=(1-pi(10,125,_))*(34+26*m);let p=Math.hypot((l+130)*1,(c-230)*1.15)+(r(l/26,c/26,2)-.5)*14;g=g*pi(34,74,p)+-5.5*(1-pi(34,58,p))+1.2*(pi(34,58,p)-pi(34,74,p)),g=Math.max(g,2.2-8*(1-pi(34,60,p)));for(let y of Hs){if(y.y===null)continue;let v=Math.hypot(l-y.x,c-y.z),x=1-pi(y.r*.9,y.r*.9+34,v);g+=(y.y-g)*x}this.h[a*vt+o]=-9+(g+9)*d}}arena(e,t){for(let n=0;n<vt;n++)for(let s=0;s<vt;s++){let r=s*ni-tt,a=n*ni-tt,o=Math.hypot(r,a),l=Math.atan2(a,r),c=150+26*(t(Math.cos(l)*2.4+5,Math.sin(l)*2.4+5)-.5)*2,h=6+pi(62,96,o)*(e(r/46+9,a/46+4)*26-3),u=1-pi(c-34,c+16,o),f=pi(300,360,o)*(1-pi(400,470,o))*Math.max(0,t(r/80+3,a/80,4)-.36)*190;this.h[n*vt+s]=Math.max(-9+(h+9)*u,-9+f)}}loch(e,t){return this.art==="insel"&&e>Gt.x0&&e<Gt.x1&&t>Gt.z0&&t<Gt.z1}roh(e,t){let n=Math.min(vt-1.001,Math.max(0,(e+tt)/ni)),s=Math.min(vt-1.001,Math.max(0,(t+tt)/ni)),r=n|0,a=s|0,o=n-r,l=s-a,c=a*vt+r,h=this.h;return o+l<=1?h[c]+(h[c+1]-h[c])*o+(h[c+vt]-h[c])*l:h[c+vt+1]+(h[c+vt]-h[c+vt+1])*(1-o)+(h[c+1]-h[c+vt+1])*(1-l)}hoehe(e,t){return this.loch(e,t)?uh:this.roh(e,t)}normale(e,t){let s=this.roh(e-1.5,t)-this.roh(e+1.5,t),r=this.roh(e,t-1.5)-this.roh(e,t+1.5),a=Math.hypot(s,2*1.5,r);return[s/a,2*1.5/a,r/a]}steil(e,t){return 1-this.normale(e,t)[1]}};function Hb(i){let e=new hh(i,"arena"),t=Os(i*31+7),n=[],s=Ob.y,r=(l,c,h,u,f=0)=>n.push({t:Xi[l],x:c,y:h,z:u,d:(f%4+4)%4}),a=44;for(let l=-a+2;l<a;l+=4)for(let c of[0,1,2]){let h=c===1?"fenster_putz":"wand_ziegel",u=Math.abs(l)<3&&c<1;r(u?"tor_blech":h,l,s+c*3,a,0),r(u?"tor_blech":h,l,s+c*3,-a,2),r(h,a,s+c*3,l,1),r(h,-a,s+c*3,l,3)}for(let l=-a+2;l<a;l+=4)for(let c of[-1,1])r("boden_beton",l,s+9.02,c*(a+2)),r("boden_beton",c*(a+2),s+9.02,l),r("bruestung",l,s+9,c*(a+.2),c>0?2:0),r("bruestung",c*(a+.2),s+9,l,c>0?3:1);for(let l of[-1,1])for(let c of[-1,1])r("schornstein",l*(a+3.4),s,c*(a+3.4)),r("container",l*24,s,c*12,0),r("container",l*12,s,c*26,1),r("kiste",l*24+2.2,s,c*12+2,0),r("kiste",l*12,s,c*26+2.2,1),r("laterne",l*40,s,c*40,l>0?1:3),r("laterne",l*40,s,c*14,l>0?1:3);for(let[l,c,h]of[[-10,2,0],[10,-2,2],[-2,-10,1],[2,10,3]])r("treppe",l,s,c,h);for(let[l,c]of[[-10,-2],[10,2],[2,-10],[-2,10]])r("boden_holz",l,s+3.02,c),r("wand_holz",l,s,c,0);r("brunnen_krone",0,s,0);for(let l=0;l<260;l++){let c=t()*6.283,h=t.von(64,138),u=Math.cos(c)*h,f=Math.sin(c)*h,d=e.roh(u,f);d<2||e.steil(u,f)>.3||r(t.gewicht([["baum_ahorn",4],["baum_herbst",3],["baum_eiche",4],["baum_tanne",4],["fels_gross",1.4],["busch_rund",3],["busch_beere",2]]),u,d-.05,f,t.ganz(4))}let o=[[[0,-a-24],[0,-a-2]],[[0,a+2],[0,a+24]]];return{saat:i,art:"arena",g:e,teile:n,truhen:[],funde:[],munition:[],plaetze:[],strassen:o,orte:Bb,aufStrasse:()=>!1,start:[[0,s,-33,0],[0,s,33,Math.PI]]}}function vm(i,e="insel"){if(e==="arena")return Hb(i);let t=new hh(i),n=Os(i*31+7),s=[],r=[],a=[],o=[],l=[],c=[],h=(v,x,b,M,T=0,R)=>{let S={t:Xi[v],x,y:b,z:M,d:(T%4+4)%4};return R!==void 0&&(S.w=R),s.push(S),S},u=(v,x,b)=>{for(let M of c)if(v+b>M[0]&&v-b<M[2]&&x+b>M[1]&&x-b<M[3])return!1;return!0},f=(v,x,b,M)=>c.push([v,x,b,M]);f(Gt.x0-3,Gt.z0-3,Gt.x1+3,Gt.z1+3);let d=(v,x,b,M,T)=>{let[R,S]=Vo(0,-1.45,T);v==="sitz"?(h("sofa",x+R,b,M+S,T),h("tisch",x,b,M,T)):v==="essen"?(h("tisch",x,b,M,T),h("stuhl",x,b,M+.85,2),h("stuhl",x,b,M-.85,0)):v==="bett"?h("bett",x+R*.55,b,M+S*.55,T):v==="kueche"?h("kueche",x+R,b,M+S,T):v==="regal"?h("regal",x+R*1.1,b,M+S*1.1,T):v==="lager"&&(h("kiste",x-.8,b,M+S,T),h("fass",x+.7,b,M+S,T))},g=(v,x,b,M,T,{art:R="putz",stock:S=1,dach:w="rot",boden:z="holz",wohnen:D=!0,laden:N=!1,seite:I=0,tor:F=!1,truhe:B=.75}={})=>{f(v-1.5,x-1.5,v+b*4+1.5,x+M*4+1.5);let J=s.length,W=Math.abs(Math.round(v*7.3+x*13.7)),j=n.ganz(b),ae=Math.min(1,M-1);for(let te=0;te<S;te++){let Pe=T+te*3,Ze=te<S-1,ke=te%2?0:b-1;for(let $=0;$<b;$++)for(let ne=0;ne<M;ne++){let ge=v+$*4+2,pe=x+ne*4+2,Xe=te>0&&$===(te%2?b-1:0)&&ne===ae;if(Xe||h(te?"boden_holz":"boden_"+z,ge,Pe+.02,pe,n.ganz(2)),Ze&&$===ke&&ne===ae)h("treppe",ge,Pe,pe,0);else if(!Xe&&!(Ze&&$===ke&&ne===ae+1)&&!(te===0&&$===j&&(I===0?ne===M-1:ne===0))){let L=n();D&&L<.62?d(n.aus(te?["bett","regal","bett","sitz"]:["sitz","essen","kueche","regal"]),ge,Pe,pe,ne===0?0:ne===M-1?2:$===0?1:3):!D&&L<.4&&d(n.aus(["lager","regal"]),ge,Pe,pe,ne===0?0:2),n()<.42&&a.push([ge+n.von(-.9,.9),Pe+.05,pe+n.von(-.4,.4)])}}let Y=($,ne,ge,pe,Xe)=>{let L=te===0&&Xe&&pe===j?F?"tor_blech":"tuer_"+R:N&&te===0&&Xe?"schaufenster":n()<(D||N?.6:.3)?"fenster_"+R:"wand_"+R;h(L,$,Pe,ne,ge)};for(let $=0;$<b;$++)Y(v+$*4+2,x+M*4,0,$,I===0),Y(v+$*4+2,x,2,$,I===2);for(let $=0;$<M;$++)Y(v,x+$*4+2,3,$,!1),Y(v+b*4,x+$*4+2,1,$,!1)}let he=T+S*3;if(n()<B){let te=S-1;r.push({x:v+(S>1?2+(te%2?0:(b-1)*4):(b-1)*4+2)+.2,y:T+te*3+.03,z:x+1,d:0,edel:!1})}if(w==="flach"){for(let te=0;te<b;te++)for(let Pe=0;Pe<M;Pe++)h("boden_beton",v+te*4+2,he+.02,x+Pe*4+2);for(let te=0;te<b;te++)h("bruestung",v+te*4+2,he,x+M*4-.18,0),h("bruestung",v+te*4+2,he,x+.18,2);for(let te=0;te<M;te++)h("bruestung",v+.18,he,x+te*4+2,3),h("bruestung",v+b*4-.18,he,x+te*4+2,1);n()<.5&&r.push({x:v+b*2,y:he+.05,z:x+2,d:0,edel:!1})}else{let te=Math.floor(M/2);for(let Pe=0;Pe<b;Pe++)for(let Ze=0;Ze<M;Ze++){let ke=Ze>=M-te,Y=Ze<te,$=ke?M-1-Ze:Y?Ze:te,ne=v+Pe*4+2,ge=x+Ze*4+2;ke?h("dach_"+w,ne,he+$*3,ge,0):Y?h("dach_"+w,ne,he+$*3,ge,2):h("boden_holz",ne,he+te*3+.02,ge,0)}for(let[Pe,Ze]of[[v+.02,3],[v+b*4-.02,1]])for(let ke=0;ke<M;ke++){let Y=ke>=M-te,$=ke<te,ne=Y?M-1-ke:$?ke:te;for(let ge=0;ge<ne;ge++)h("wand_"+R,Pe,he+ge*3,x+ke*4+2,Ze);(Y||$)&&s.push({t:Xi["giebel_"+R],x:Pe,y:he+ne*3,z:x+ke*4+2,d:Y?1:3})}}for(let te=J;te<s.length;te++)s[te].ton=W},_=Object.fromEntries(Hs.map(v=>[v.id,v])),m=(v,x,b,M,T,R,S)=>{for(let w=0,z=0;w<b&&z<b*8;z++){let D=n()*Math.PI*2,N=Math.sqrt(n.von(M*M,T*T)),I=x.x+Math.cos(D)*N,F=x.z+Math.sin(D)*N;if(!u(I,F,R))continue;let B=t.hoehe(I,F);B<.8||(h(typeof v=="string"?v:n.aus(v),I,B-.03,F,n.ganz(4)),S&&f(I-R,F-R,I+R,F+R),w++)}};{let v=_.kronstadt;f(-8,-8,8,8),h("brunnen_krone",0,v.y,0);for(let b of[-10,10])l.push([[b,-76],[b,76]]);for(let b of[-10,10])l.push([[-76,b],[76,b]]);for(let b of[-46,46])l.push([[b,-60],[b,60]]);f(-76,-14,76,-6.5),f(-76,6.5,76,14),f(-14,-76,-6.5,76),f(6.5,-76,14,76),f(-49,-60,-43,60),f(43,-60,49,60);let x=[["putz","rot"],["ziegel","flach"],["putz","blau"],["ziegel","rot"],["putz","flach"]];for(let b of[-1,1])for(let M of[-1,1]){let T=0;for(let[R,S,w,z]of[[16,16,3,2],[32,16,2,3],[16,28,3,3],[30,34,3,2],[16,46,2,2],[30,48,3,3],[52,18,3,3],[52,36,3,2]]){let[D,N]=x[(T+(b>0?1:0)+(M>0?2:0))%5],I=b>0?R:-R-w*4,F=M>0?S:-S-z*4;g(I,F,w,z,v.y,{art:D,dach:z%2&&N!=="flach"?"flach":N,stock:T<3?2+n.ganz(2):1+n.ganz(2),laden:T<3&&n()<.7,seite:M>0?2:0,boden:T<3?"fliese":"holz"}),T++}}for(let b=-3;b<=3;b++)for(let M of[-1,1])b&&(h("laterne",b*20,v.y,M*14.6,M>0?2:0),h("laterne",M*14.6,v.y,b*20,M>0?3:1));for(let[b,M,T]of[[-5,-5.5,0],[5,-5.5,0],[-5,5.5,2],[5,5.5,2]])h("bank",b,v.y,M,T);m(["muelltonne","hydrant","kiste"],v,26,14,74,.8,!0),m(["baum_ahorn","baum_herbst"],v,24,20,82,2.4,!0)}{let v=_.lindenhain;l.push([[-284,72],[-156,72]],[[-220,10],[-220,134]]),f(-284,68,-156,76),f(-224,10,-216,134);let x=0;for(let b of[44,82,108,22])for(let M of[-276,-252,-208,-184]){if(Math.hypot(M+5-v.x,b+4-v.z)>66)continue;let T=b<72;g(M,b,2+x%2,2,v.y,{art:["holz","putz","ziegel"][x%3],dach:x%2?"blau":"rot",stock:1+x%2,seite:T?0:2});let R=T?b+13:b-5;for(let S=0;S<4;S++)S!==1&&h("lattenzaun",M+S*4,v.y,R,0);h("briefkasten",M+7,v.y,R,0),x++}for(let b=-2;b<=2;b++)b&&h("laterne",v.x+b*26,v.y,76.8,2);m(["baum_eiche","baum_birke"],v,26,10,70,2.6,!0),m(["busch_rund","busch_beere","blumen"],v,40,8,70,.9,!0)}{let v=_.stahlwerk;g(v.x-30,v.z-20,7,5,v.y,{art:"blech",dach:"flach",stock:2,wohnen:!1,boden:"beton",tor:!0}),g(v.x+14,v.z+8,4,4,v.y,{art:"blech",dach:"blech",stock:1,wohnen:!1,boden:"beton",tor:!0}),g(v.x-44,v.z+22,3,2,v.y,{art:"ziegel",dach:"flach",stock:2,wohnen:!1,boden:"beton"});for(let[x,b,M,T,R]of[["schornstein",24,-30,0,2.5],["schornstein",34,-22,0,2.5],["silo",42,0,0,3],["silo",48,6,0,3],["tank_gross",-44,-18,0,3.5],["tank_gross",-50,-10,1,3.5]])h(x,v.x+b,v.y,v.z+M,T),f(v.x+b-R,v.z+M-R,v.x+b+R,v.z+M+R);for(let x=0;x<9;x++){let b=v.x-20+x%5*7,M=v.z+34+(x/5|0)*9;h("container",b,v.y,M,x%4===3?1:0),x%3===0&&h("container",b,v.y+2.76,M,0),f(b-3.2,M-3.2,b+3.2,M+3.2)}r.push({x:v.x-20,y:v.y+5.53,z:v.z+34,d:0,edel:!0}),m(["fass","kiste","palette","maschine"],v,34,8,70,1.3,!0)}{let v=_.altwerk;g(v.x-22,v.z-16,6,4,v.y,{art:"ziegel",dach:"rot",stock:2,wohnen:!1,boden:"beton",tor:!0,truhe:1}),g(v.x+10,v.z-34,3,3,v.y,{art:"ziegel",dach:"flach",stock:1,wohnen:!1,boden:"beton"}),g(v.x-34,v.z+14,4,2,v.y,{art:"ziegel",dach:"blech",stock:1,wohnen:!1,boden:"beton"}),h("schornstein",v.x+14,v.y,v.z-6),f(v.x+11,v.z-9,v.x+17,v.z-3),m(["maschine","fass","kiste","fels_klein","busch_rund"],v,42,6,58,1.2,!0),m(["baum_birke","baum_herbst"],v,14,28,60,2.4,!0)}{let v=_.goldacker;g(v.x-34,v.z-30,3,2,v.y,{art:"holz",dach:"rot",stock:2,truhe:1}),g(v.x+4,v.z-34,4,4,v.y,{art:"holz",dach:"rot",stock:1,wohnen:!1,tor:!0,truhe:1}),h("windmuehle",v.x-30,v.y,v.z+24),f(v.x-34,v.z+20,v.x-26,v.z+28),h("windfluegel",v.x-30,v.y+9.9,v.z+24+3);for(let x of[30,36])h("silo",v.x+x,v.y,v.z-26),f(v.x+x-3,v.z-29,v.x+x+3,v.z-23);for(let x=0;x<12;x++)h("zaun",v.x-8+x*4,v.y,v.z+4,0),h("zaun",v.x-8+x*4,v.y,v.z+52,0);for(let x=0;x<12;x++)x%5!==2&&(h("zaun",v.x-10,v.y,v.z+6+x*4,1),h("zaun",v.x+38,v.y,v.z+6+x*4,1));m("heuballen",v,16,6,70,1.4,!0),m(["baum_eiche","baum_ahorn"],v,14,50,78,2.6,!0)}{let v=_.tanke;h("tankdach",v.x,v.y,v.z+8),f(v.x-7,v.z+3,v.x+7,v.z+13);for(let x of[-3.5,3.5])for(let b of[6.2,9.8])h("zapfsaeule",v.x+x,v.y,v.z+b,1);g(v.x-8,v.z-14,4,2,v.y,{art:"putz",dach:"flach",stock:1,laden:!0,boden:"fliese",wohnen:!1,truhe:1}),m(["fass","muelltonne","kiste"],v,9,12,30,1,!0)}{let v=_.muschelbucht;g(v.x-30,v.z-20,3,2,v.y,{art:"holz",dach:"blau",stock:1,truhe:1}),g(v.x-8,v.z-34,3,2,v.y,{art:"putz",dach:"blau",stock:2,laden:!0}),g(v.x-38,v.z+14,2,2,v.y,{art:"holz",dach:"rot",stock:1}),h("wachturm",v.x+14,v.y,v.z+8),f(v.x+11,v.z+5,v.x+17,v.z+11),r.push({x:v.x+14,y:v.y+3.1,z:v.z+8,d:0,edel:!1}),h("treppe",v.x+14,v.y,v.z+11.6,0),m("sonnenschirm",v,12,8,48,1.8,!0),m("liege",v,18,6,50,1,!0),m(["baum_palme"],v,30,12,84,2.2,!0);for(let x=0;x<9;x++)h("steg",v.x+60+x*4,1.1,v.z+6,1);h("boot",v.x+80,.05,v.z+10,1),h("boot",v.x+88,.05,v.z+2,3)}{let v=_.spiegelsee;for(let b=0;b<7;b++)h("steg",v.x-52+b*4,1,v.z,1);h("boot",v.x-34,.05,v.z+4,1),h("boot",v.x+10,.05,v.z-12,2),g(v.x-76,v.z-6,2,2,Math.max(3,Math.ceil(t.roh(v.x-72,v.z-2)/3)*3),{art:"holz",dach:"rot",stock:1,truhe:1}),m(["baum_birke","baum_eiche"],v,34,52,86,2.4,!0),m(["fels_mittel","fels_klein","busch_rund"],v,26,46,80,1.2,!0)}{let v=_.fluesterwald;m(["baum_tanne","baum_fichte","baum_tanne","baum_fichte","baum_birke"],v,210,6,104,1.9,!0),m(["fels_gross","fels_mittel"],v,18,8,100,2,!0),m(["busch_rund","busch_beere"],v,40,4,100,1,!0);for(let[x,b]of[[0,0],[38,-30],[-44,26]]){let M=Math.round((v.x+x)/4)*4,T=Math.round((v.z+b)/4)*4,R=Math.max(t.roh(M,T),t.roh(M+8,T),t.roh(M,T+8),t.roh(M+8,T+8),t.roh(M+4,T+4))+.15;r.push({x:M+4,y:R,z:T+4,d:0,edel:!1})}}{let v=_.sturmspitze;m(["fels_gross","fels_gross","fels_mittel"],v,60,6,104,2.4,!0),m(["baum_fichte"],v,46,46,120,2.4,!0);let x=t.roh(v.x,v.z);r.push({x:v.x,y:x+.05,z:v.z,d:0,edel:!0})}{let{x0:v,z0:x,x1:b,z1:M,tief:T,oben:R}=Gt,S=(b-v)/4,w=(M-x)/4,z=2;for(let I=0;I<S;I++)for(let F=0;F<w;F++){let B=v+I*4+2,J=x+F*4+2;h("boden_beton",B,T,J),I===z&&F>=w-5&&F<w-1||h(Math.abs(I-z)<2&&F>=w-5?"boden_beton":"boden_gras",B,R,J)}for(let I=0;I<4;I++){let F=T+I*3;for(let B=0;B<S;B++)h("wand_blech",v+B*4+2,F,x,2),h("wand_blech",v+B*4+2,F,M,0);for(let B=0;B<w;B++)h("wand_blech",v,F,x+B*4+2,3),h("wand_blech",b,F,x+B*4+2,1);if(h("treppe",v+z*4+2,T+I*3,M-18+I*4,2),I<3)for(let B=0;B<=I;B++)h("wand_blech",v+z*4+2,T+B*3,M-16+I*4,0)}let D=(v+b)/2+4,N=(x+M)/2-4;h("reaktor",D,T,N);for(let I=0;I<6;I++)h("serverschrank",b-1,T,x+8+I*1.1,3),h("serverschrank",v+1,T,x+4+I*1.1,1);for(let[I,F]of[[b-3,x+2],[b-3,M-2],[D,x+2],[v+3,x+2]])r.push({x:I,y:T+.03,z:F,d:0,edel:!0});for(let I=1;I<5;I++)h(I===3?"tuer_blech":"fenster_blech",v+16,T,x+I*4-2,1);for(let I=0;I<4;I++)h(I===1?"tor_blech":"wand_blech",v+I*4+2,T,x+16,0);for(let I=7;I<10;I++)h(I===8?"tuer_blech":"fenster_blech",v+I*4+2,T,M-12,0);for(let I=0;I<3;I++)h(I===1?"tor_blech":"wand_blech",v+28,T,M-10+I*4,1);for(let I=0;I<4;I++)for(let F=0;F<4;F++)h("boden_beton",v+I*4+2,T+3.2,x+F*4+2);for(let I=7;I<10;I++)for(let F=0;F<3;F++)h("boden_beton",v+I*4+2,T+3.2,M-10+F*4);for(let[I,F,B]of[[v+6,x+13,0],[v+10,x+13,0],[D,N+6.5,2],[D-4,N+6.5,2],[D+4,N+6.5,2],[b-6,M-1.4,2]])h("schaltpult",I,T,F,B);for(let I=0;I<4;I++)h("glastank",b-11+I*2.6,T,M-9.4);for(let I of[4,5,6,7,8,9])h("rohrwand",v+I*4+2,T+1.6,x+.1,0),h("rohrwand",b-.1,T+4,x+I*4-8,3);for(let[I,F]of[[v+5,x+7],[v+11,x+7],[b-6,M-6]])h("leuchte",I,T+2.8,F,0);for(let I=0;I<3;I++)for(let F=0;F<4;F++)(I>0||F<2)&&h("leuchte",v+8+I*12,R-.5,x+5+F*9,F%2);for(let[I,F,B,J]of[["maschine",v+20,x+1.6,0],["maschine",v+24,x+1.6,0],["tank_gross",b-3,x+20,0],["kiste",v+19,M-3,0],["kiste",v+20.2,M-2.6,1],["kiste",v+3,M-3,0],["fass",v+22,M-2,0],["fass",v+22.8,M-2.4,0],["fass",v+1.4,x+20,0],["container",v+17,x+24,1],["regal",v+1.2,x+14,1],["stuhl",v+6,x+14.3,2],["stuhl",v+10,x+14.3,2],["stuhl",D,N+5.2,0]])h(I,F,T,B,J);for(let[I,F,B]of[["baum_tanne",22,8],["baum_eiche",32,12],["baum_tanne",34,30],["baum_fichte",24,34],["baum_birke",4,6],["baum_tanne",12,4],["baum_eiche",24,21],["fels_gross",30,23],["fels_mittel",17,15],["fels_mittel",36,5],["fels_gross",5,36],["busch_rund",19,28],["busch_beere",28,5],["busch_rund",36,20],["busch_beere",4,15],["busch_rund",30,36],["busch_rund",14,11],["blumen",20,12],["blumen",28,28],["blumen",8,9],["blumen",35,25]])h(I,v+F,R,x+B);for(let I=0;I<12;I++)a.push([n.von(v+14,b-3),T+.05,n.von(x+3,M-3)]);h("tor_bunker",v+z*4+2,R,M-3.4,0),m(["baum_tanne","baum_eiche","busch_rund","fels_mittel"],_.anlage,40,28,52,2,!0)}l.push([[76,10],[180,40]],[[180,40],[300,180]],[[-76,10],[-156,72]],[[10,-76],[100,-220]],[[180,40],[290,-30]],[[10,76],[50,200]],[[-10,76],[-90,170]],[[-46,-60],[-60,-260]]);let p=(v,x,b)=>{for(let M of l)for(let T=0;T<M.length-1;T++){let[R,S]=M[T],[w,z]=M[T+1],D=w-R,N=z-S,I=Math.min(1,Math.max(0,((v-R)*D+(x-S)*N)/(D*D+N*N)));if(Math.hypot(v-R-D*I,x-S-N*I)<b)return!0}return!1};for(let[v,x]of Hs.entries()){if(x.geheim||x.y===null)continue;let b=v*2.1,M=x.x+Math.cos(b)*(x.r+8),T=x.z+Math.sin(b)*(x.r+8);t.roh(M,T)>1&&(h("schild_ort",M,t.roh(M,T)-.05,T,v%4).ort=x.id)}for(let v=0,x=0;v<860&&x<12e3;x++){let b=n.von(-430,430),M=n.von(-430,430),T=t.roh(b,M);if(T<2.6||t.steil(b,M)>.35||!u(b,M,2)||p(b,M,6)||Hs.some(w=>w.y!==null&&Math.hypot(b-w.x,M-w.z)<w.r))continue;let S=T>22?n.aus(["baum_fichte","fels_gross","fels_mittel"]):n.gewicht([["baum_eiche",5],["baum_ahorn",4],["baum_herbst",1.4],["baum_birke",3],["baum_tanne",3],["fels_gross",1],["fels_mittel",1.5],["busch_rund",3],["busch_beere",1.5]]);h(S,b,T-.05,M,n.ganz(4)),f(b-1.6,M-1.6,b+1.6,M+1.6),v++}for(let[v,x,b]of[["kronstadt",-26,10],["kronstadt",27,-10],["lindenhain",10,0],["lindenhain",-40,0],["stahlwerk",5,26],["altwerk",0,34],["goldacker",-10,-4],["tanke",14,-4],["tanke",-16,14],["muschelbucht",-14,2],["goldacker",52,0],["stahlwerk",-14,-36]]){let M=_[v],T=M.x+x,R=M.z+b;o.push({x:T,y:t.roh(T,R),z:R}),h("kapsel_fahrzeug",T,t.roh(T,R),R,0)}for(let v=0;v<34;v++)for(let x=0;x<30;x++){let b=n.von(-380,380),M=n.von(-380,380),T=t.roh(b,M);if(!(T<2||!u(b,M,1.5)||t.steil(b,M)>.25)){a.push([b,T+.05,M]);break}}let y=[];for(let v of a)n()<.22&&y.push([v[0]+.9,v[1],v[2]]);return{saat:i,art:"insel",g:t,teile:s,truhen:r,funde:a,munition:y,plaetze:o,strassen:l,orte:Hs,aufStrasse:p}}function xm(i,e,t,n=Hs){if(n===Hs&&e<4&&i>Gt.x0&&i<Gt.x1&&t>Gt.z0&&t<Gt.z1)return Hs[10];let s=null,r=1e9;for(let a of n){if(a.geheim)continue;let o=Math.hypot(i-a.x,t-a.z);o<a.r+6&&o<r&&(s=a,r=o)}return s}var _m=.12,Sr=[0,1,3,2],fh=i=>[i%2?1:-1,i>1?1:-1],Tf=(i,e)=>{let[t,n]=fh(i),[s,r]=fh(e);return r<n?0:s<t?1:r>n?2:3},Af={wand:9,boden:4,dach:4,rampe:4},vs=(i,e)=>Array.from({length:e},(t,n)=>n).filter(t=>i>>t&1);function bm(i){if(i.length<2)return 0;let e=Sr.indexOf(i[0]),t=Sr[(e+1)%4]===i[1]?0:1;return 1+e+4*t+8*(i.length-2)}function Rf(i){if(!i)return[];let e=i-1,t=e%4,n=e&4?3:1;return Array.from({length:(e>>3)+2},(s,r)=>Sr[(t+n*r)%4])}function Mm(i,e){if(i.includes(e)||i.length>3)return!1;if(!i.length)return!0;let t=Sr.indexOf(i[i.length-1]),n=Sr.indexOf(e);if(i.length===1)return(t+1)%4===n||(t+3)%4===n;let s=Sr[(Sr.indexOf(i[0])+1)%4]===i[1]?1:3;return(t+s)%4===n}function Sm(i,e){if(!Number.isInteger(e)||e<0)return!1;if(i==="rampe")return e<=24;let t=Af[i];if(!t||e>=2**t-1)return!1;if(i!=="wand")return!0;let n=vs(~e&511,9),s=new Set([n[0]]),r=[n[0]];for(;r.length;){let a=r.pop(),o=a%3,l=a/3|0;for(let[c,h]of[[o-1,l],[o+1,l],[o,l-1],[o,l+1]]){let u=h*3+c;c<0||c>2||h<0||h>2||e>>u&1||s.has(u)||(s.add(u),r.push(u))}}return s.size===n.length}function Cf(i){let e=zt[i.t].name;return i.v||(e.startsWith("s_tuer")?18:e.startsWith("s_fenster")?16:0)}function Vb(i){let e=new Set(vs(~i&511,9)),t=[];for(let n=0;n<9;n++){if(!e.has(n))continue;let s=n%3,r=n/3|0,a=1,o=1;for(;s+a<3&&e.has(n+a);)a++;for(;r+o<3&&Array.from({length:a},(l,c)=>n+o*3+c).every(l=>e.has(l));)o++;for(let l=0;l<o;l++)for(let c=0;c<a;c++)e.delete(n+l*3+c);t.push([-2+s*4/3,r,-_m,-2+(s+a)*4/3,r+o,_m])}return t}function zf(i){let e=Rf(i),t=e.map(fh);return e.length===2?[{art:"lauf",x0:Math.min(t[0][0],t[1][0])-1,x1:Math.max(t[0][0],t[1][0])+1,z0:Math.min(t[0][1],t[1][1])-1,z1:Math.max(t[0][1],t[1][1])+1,y0:0,y1:3,d:Tf(e[0],e[1])}]:e.map((n,s)=>{let r={x0:t[s][0]-1,x1:t[s][0]+1,z0:t[s][1]-1,z1:t[s][1]+1};return s>0&&s<e.length-1?{...r,art:"absatz",y0:1.36,y1:1.5,d:0}:s?{...r,art:"lauf",y0:1.5,y1:3,d:Tf(e[s-1],n)}:{...r,art:"lauf",y0:0,y1:1.5,d:Tf(n,e[1])}})}var ym=new Map;function wm(i){let e=zt[i.t];if(!i.v)return e.formen;let t=e.bau+i.v,n=ym.get(t);return n||(e.bau==="wand"?n=Vb(i.v):e.bau==="rampe"?n=zf(i.v).map(s=>[s.x0,s.y0,s.z0,s.x1,s.y1,s.z1,s.art==="lauf"?"rampe":"kasten",s.d]):n=vs(~i.v&15,4).map(s=>{let[r,a]=fh(s);return e.bau==="boden"?[r-1,-.14,a-1,r+1,0,a+1]:[r-1,0,a-1,r+1,1.5,a+1,"spitze"]}),ym.set(t,n),n)}var $n=8,If=160,Pf=(i,e)=>(i+If/2)*If+(e+If/2),Go=class i{constructor(e){this.g=e,this.gitter=new Map,this.teile=new Map,this.marke=0}formen(e){let t=[];for(let n of wm(e)){let[s,r]=Vo(n[0],n[2],e.d),[a,o]=Vo(n[3],n[5],e.d),l={x0:e.x+Math.min(s,a),y0:e.y+n[1],z0:e.z+Math.min(r,o),x1:e.x+Math.max(s,a),y1:e.y+n[4],z1:e.z+Math.max(r,o),art:n[6]||"kasten",d:(e.d+(n[7]||0))%4,teil:e,m:0};t.push(l)}return t}hinein(e){let t=this.formen(e);this.teile.set(e.id,{t:e,fs:t});for(let n of t)this.zellen(n,s=>s.push(n));return e}hinaus(e){let t=this.teile.get(e);if(!t)return null;for(let n of t.fs)this.zellen(n,s=>{let r=s.indexOf(n);r>=0&&(s[r]=s[s.length-1],s.pop())});return this.teile.delete(e),t.t}zellen(e,t){let n=Math.floor(e.x0/$n),s=Math.floor(e.x1/$n),r=Math.floor(e.z0/$n),a=Math.floor(e.z1/$n);for(let o=n;o<=s;o++)for(let l=r;l<=a;l++){let c=Pf(o,l),h=this.gitter.get(c);h||this.gitter.set(c,h=[]),t(h)}}nahe(e,t,n,s,r=[]){r.length=0;let a=++this.marke,o=Math.floor(n/$n),l=Math.floor(s/$n);for(let c=Math.floor(e/$n);c<=o;c++)for(let h=Math.floor(t/$n);h<=l;h++){let u=this.gitter.get(Pf(c,h));if(u)for(let f of u)f.m===a||f.x0>n||f.x1<e||f.z0>s||f.z1<t||(f.m=a,r.push(f))}return r}static flaeche(e,t,n){if(e.art==="spitze"){let a=1-Math.max(Math.abs(t-e.teil.x),Math.abs(n-e.teil.z))/2;return e.y0+(e.y1-e.y0)*Math.max(0,Math.min(1,a))}let s=e.d,r=s===0?(e.z1-n)/(e.z1-e.z0):s===2?(n-e.z0)/(e.z1-e.z0):s===1?(e.x1-t)/(e.x1-e.x0):(t-e.x0)/(e.x1-e.x0);return e.y0+(e.y1-e.y0)*Math.max(0,Math.min(1,r))}boden(e,t,n,s=.3,r=.55){let a=this.g.hoehe(e,t);a>n+1.2&&a!==uh&&(a=Math.max(a,-1e9));let o=null;for(let l of this.nahe(e-s,t-s,e+s,t+s,Em)){let c;if(l.art!=="glas"){if(l.art==="rampe"||l.art==="spitze"){if(e<l.x0-.05||e>l.x1+.05||t<l.z0-.05||t>l.z1+.05)continue;c=i.flaeche(l,e,t)}else{if(l.art==="rund"){let h=(l.x0+l.x1)/2,u=(l.z0+l.z1)/2;if(Math.hypot(e-h,t-u)>(l.x1-l.x0)/2+s*.6)continue}c=l.y1}c<=n+r&&c>a&&(a=c,o=l.teil)}}return{y:a,teil:o}}schieben(e,t,n,s=.55){let r=!1;for(let a of this.nahe(e.x-t-.1,e.z-t-.1,e.x+t+.1,e.z+t+.1,Gb)){if(a.art==="rampe"||a.art==="spitze"||a.y1<=e.y+s||a.y0>=e.y+n)continue;if(a.art==="rund"){let f=(a.x0+a.x1)/2,d=(a.z0+a.z1)/2,g=(a.x1-a.x0)/2+t,_=e.x-f,m=e.z-d,p=Math.hypot(_,m);if(p<g){let y=p>1e-4?g/p:0;e.x=f+(p>1e-4?_*y:g),e.z=d+m*y,r=!0}continue}let o=Math.max(a.x0,Math.min(e.x,a.x1)),l=Math.max(a.z0,Math.min(e.z,a.z1)),c=e.x-o,h=e.z-l,u=c*c+h*h;if(!(u>=t*t))if(r=!0,u>1e-8){let f=Math.sqrt(u);e.x=o+c/f*t,e.z=l+h/f*t}else{let f=e.x-a.x0,d=a.x1-e.x,g=e.z-a.z0,_=a.z1-e.z,m=Math.min(f,d,g,_);m===f?e.x=a.x0-t:m===d?e.x=a.x1+t:m===g?e.z=a.z0-t:e.z=a.z1+t}}return r}decke(e,t,n,s,r){let a=1e9;for(let o of this.nahe(e-s*.7,t-s*.7,e+s*.7,t+s*.7,Em)){if(o.art==="glas"||o.teil.v&&(o.art==="rampe"||o.art==="spitze")&&(e<o.x0||e>o.x1||t<o.z0||t>o.z1))continue;let l=o.art==="rampe"||o.art==="spitze"?i.flaeche(o,e,t)-.15:o.y0;l>n+.6&&l<a&&(a=l)}return a}strahl(e,t,n,s=!0,r=null){let a=n,o=null,l=null;for(let y=0,v=0;y<=n;){let x=e[0]+t[0]*y,b=e[1]+t[1]*y,M=e[2]+t[2]*y,T=this.g.hoehe(x,M);if(b<T){let R=v,S=y;for(let w=0;w<8;w++){let z=(R+S)/2;e[1]+t[1]*z<this.g.hoehe(e[0]+t[0]*z,e[2]+t[2]*z)?S=z:R=z}a=S,o="boden";break}v=y,y+=T===uh?1.5:Math.max(1.2,Math.min(12,(b-T)*.6))}let c=++this.marke,h=Math.floor(e[0]/$n),u=Math.floor(e[2]/$n),f=t[0]>0?1:-1,d=t[2]>0?1:-1,g=Math.abs(t[0])>1e-9?$n/Math.abs(t[0]):1e9,_=Math.abs(t[2])>1e-9?$n/Math.abs(t[2]):1e9,m=Math.abs(t[0])>1e-9?((h+(f>0?1:0))*$n-e[0])/t[0]:1e9,p=Math.abs(t[2])>1e-9?((u+(d>0?1:0))*$n-e[2])/t[2]:1e9;for(let y=0;y<=a;){let v=this.gitter.get(Pf(h,u));if(v)for(let x of v){if(x.m===c||(x.m=c,s&&x.art==="glas")||r&&x.teil===r)continue;let b=Tm(x,e,t,a);b!==null&&b<a&&(a=b,o=x.teil)}m<p?(y=m,m+=g,h+=f):(y=p,p+=_,u+=d)}return{t:a,treffer:o}}vollstrahl(e,t,n,s){let r=n,a=null;for(let o of s)for(let l of this.formen({...o,t:Xi[`s_${o.form}_${zt[o.t].stoff}`],v:0})){let c=Tm(l,e,t,r);c!==null&&c<r&&(r=c,a=o)}return{t:r,treffer:a}}sicht(e,t){let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(n[0],n[1],n[2]);return s<.01?!0:this.strahl(e,[n[0]/s,n[1]/s,n[2]/s],s).treffer===null}},Em=[],Gb=[];function Tm(i,e,t,n){if(i.art==="rund"){let c=(i.x0+i.x1)/2,h=(i.z0+i.z1)/2,u=(i.x1-i.x0)/2,f=e[0]-c,d=e[2]-h,g=t[0]*t[0]+t[2]*t[2];if(g<1e-9)return null;let _=f*t[0]+d*t[2],m=f*f+d*d-u*u,p=_*_-g*m;if(p<0)return null;let y=(-_-Math.sqrt(p))/g,v=e[1]+t[1]*y;return y>=0&&v>=i.y0&&v<=i.y1?y:null}let s=0,r=n;for(let c=0;c<3;c++){let h=c===0?i.x0:c===1?i.y0-(i.art==="rampe"?.15:0):i.z0,u=c===0?i.x1:c===1?i.y1:i.z1;if(Math.abs(t[c])<1e-9){if(e[c]<h||e[c]>u)return null;continue}let f=(h-e[c])/t[c],d=(u-e[c])/t[c];if(f>d){let g=f;f=d,d=g}if(f>s&&(s=f),d<r&&(r=d),s>r)return null}if(i.art!=="rampe"&&i.art!=="spitze")return s;let a=c=>e[1]+t[1]*c-Go.flaeche(i,e[0]+t[0]*c,e[2]+t[2]*c)+.07,o=a(s);if(Math.abs(o)<.08)return s;let l=Math.max(2,Math.ceil((r-s)/.5));for(let c=1;c<=l;c++){let h=s+(r-s)*c/l,u=a(h);if(u*o<0||Math.abs(u)<.08){let f=h-(r-s)/l,d=h;for(let g=0;g<6;g++){let _=(f+d)/2;a(_)*o>0?f=_:d=_}return f}o=u}return null}var Xn={sportwagen:{name:"Sportwagen",tempo:34,zug:15,lenk:1.9,griff:6.5,r:1.35,h:1.25,hp:700,schwer:1,sitz:[.36,.12,-.1],boden:0,gelaende:.55,sitze:2},auto:{name:"Auto",tempo:29,zug:13,lenk:1.9,griff:6.3,r:1.4,h:1.45,hp:850,schwer:1.1,sitz:[.36,.14,-.05],boden:0,gelaende:.7,sitze:4},gelaende:{name:"Gel\xE4ndewagen",tempo:24,zug:11,lenk:1.8,griff:6,r:1.45,h:2,hp:1e3,schwer:1.4,sitz:[.4,.5,.05],boden:0,gelaende:.95,sitze:4},monstertruck:{name:"Monstertruck",tempo:21,zug:10,lenk:1.6,griff:5,r:1.9,h:3,hp:1500,schwer:2.4,sitz:[.38,1.5,0],boden:0,gelaende:1,sitze:2,walze:!0},buggy:{name:"Buggy",tempo:30,zug:16,lenk:2.1,griff:5.6,r:1.4,h:1.45,hp:750,schwer:.9,sitz:[.33,.02,-.12],boden:0,gelaende:.95,sitze:2},quad:{name:"Quad",tempo:23,zug:14,lenk:2.5,griff:7,r:.8,h:1.3,hp:500,schwer:.6,sitz:[0,.42,-.3],boden:0,gelaende:.95,sitze:2,offen:!0},dirtbike:{name:"Dirtbike",tempo:29,zug:17,lenk:2.7,griff:7.5,r:.55,h:1.3,hp:400,schwer:.4,sitz:[0,.52,-.25],boden:0,gelaende:.9,sitze:1,offen:!0},hover:{name:"Hover-Car",tempo:28,zug:12,lenk:2.1,griff:2.2,r:1.4,h:1.3,hp:750,schwer:.9,sitz:[0,.15,-.1],boden:.45,gelaende:1,sitze:1,schwebt:!0}};for(let i of Object.values(Xn))i.breit=i.offen?i.r*.75:i.walze?1.35:1.02,i.enden=i.offen?[.5,-.5]:[1.25,-1.25];function Am(i,e,t=.36){for(let n of e){let s=Xn[n.art];if(i.y>n.y+s.h-.35||i.y+1.6<n.y)continue;let r=Math.sin(n.gier),a=Math.cos(n.gier),o=i.x-n.x,l=i.z-n.z,c=Math.max(-1,Math.min(1,(o*r+l*a)/s.enden[0]))*s.enden[0],h=o-r*c,u=l-a*c,f=Math.hypot(h,u),d=s.breit*.96+t;f<d&&f>.001&&(i.x+=h/f*(d-f),i.z+=u/f*(d-f))}}function Df(i,e,t,n){let s=Xn[i.art],r=e?(e.t&1?1:0)-(e.t&2?1:0):0,a=e?(e.t&4?1:0)-(e.t&8?1:0):0,o=e?!!(e.t&16):!0,l=e&&e.t&64?1.18:1,c=i.y<-.3&&!s.schwebt,h=s.tempo*l*(c?.3:1);(i.boden||s.schwebt)&&(r>0?i.tempo+=s.zug*l*(1-Math.max(0,i.tempo)/h)*n*(i.tempo<0?2:1):r<0?i.tempo-=(i.tempo>0?s.zug*2:s.zug*.6*(1+i.tempo/(h*.35)))*n:i.tempo*=Math.exp(-.55*n),o&&(i.tempo*=Math.exp(-(e?1.8:3)*n))),i.lenk+=(a-i.lenk)*(1-Math.exp(-9*n));let u=Math.abs(i.tempo),f=Math.min(1,u/5)*(1-.45*Math.min(1,u/s.tempo));i.gier+=i.lenk*s.lenk*f*Math.sign(i.tempo||1)*n*(o&&e?1.45:1),i.quer+=-i.lenk*u*(o&&e?.9:.35)*n*3,i.quer*=Math.exp(-(o&&e?s.griff*.35:s.griff)*n);let d=Math.sin(i.gier),g=Math.cos(i.gier),_=d*i.tempo+g*i.quer,m=g*i.tempo-d*i.quer,p=Math.max(1,Math.ceil(u*n/.5)),y=0;for(let D=0;D<p;D++){let N=i.x,I=i.z;i.x+=_*n/p,i.z+=m*n/p;let F=i.x,B=i.z,J=!1;for(let j of s.enden){let ae={x:i.x+d*j,y:i.y,z:i.z+g*j},he=ae.x,te=ae.z;t.schieben(ae,s.breit,s.h,.75)&&(J=!0,i.x+=ae.x-he,i.z+=ae.z-te,i.gier+=Math.max(-.05,Math.min(.05,((ae.x-he)*g-(ae.z-te)*d)/(j*3))))}if(J){let j=Math.hypot(i.x-F,i.z-B);j>.01&&(y=Math.max(y,u*Math.min(1,j*6)),i.tempo*=.8,i.quer*=.5)}if(t.boden(i.x,i.z,i.y,.4,.9).y>i.y+1.15){i.x=N,i.z=I,y=Math.max(y,u),i.tempo*=-.25;break}}i.x=Math.max(-500,Math.min(500,i.x)),i.z=Math.max(-500,Math.min(500,i.z));let v=1.35,x=(D,N)=>{let I=t.boden(D,N,i.y,.2,1.1).y;return s.schwebt||I>-1.2?Math.max(I,s.schwebt?0:-1.2):-1.2},b=x(i.x+d*v,i.z+g*v),M=x(i.x-d*v,i.z-g*v),T=x(i.x+g*.8,i.z-d*.8),R=x(i.x-g*.8,i.z+d*.8),S=t.boden(i.x,i.z,i.y,.3,1.1).y,w=Math.max((b+M+T+R)/4,Math.min(S,Math.max(b,M)),s.schwebt?0:-1.2)+s.boden;i.vy-=19*n;let z=i.y+i.vy*n;if(z<=w){!i.boden&&i.vy<-11&&(y=Math.max(y,-i.vy*.6)),z=i.y+(w-i.y)*(1-Math.exp(-(s.schwebt?7:18)*n)),z<w-.4&&(z=w-.4),i.vy=Math.max(i.vy,i.boden&&w>i.y?Math.min(7,(w-i.y)/n*.25):0),i.boden=!0;let D=Math.atan2(b-M,2*v),N=Math.atan2(T-R,1.6),I=1-Math.exp(-10*n);i.nx+=(D-i.nx)*I,i.nz+=(N-i.nz)*I,i.tempo-=Math.sin(i.nx)*(s.schwebt?5:11)*(1.25-s.gelaende)*n*2}else i.boden=z-w<.12;return i.y=z,y}var wr={vor:1,zurueck:2,links:4,rechts:8,sprung:16,ducken:32,sprint:64,feuer:128,zielen:256,nachladen:512,nutzen:1024},Gs=1/30,dh=.36,xs=1.8,Wb=1.25,Vs={gehen:5,sprint:7.8,ducken:2.7,zielen:3.3,wasser:3.2,rutsch:9.6},Rm=i=>i.duck?Wb:xs;function ph(i=0,e=0,t=0){return{x:i,y:e,z:t,vx:0,vy:0,vz:0,gier:0,neig:0,boden:!0,duck:!1,sprint:!1,zielt:!1,wasser:!1,modus:"fuss",fall:0,sprungalt:!1,gleiter:!1,rutsch:0,klett:0}}function Lf(i,e,t,n=Gs){i.gier=e.gier,i.neig=e.neig;let s=e.t,r=(s&8?1:0)-(s&4?1:0),a=(s&1?1:0)-(s&2?1:0),o=Math.hypot(r,a);o>0&&(r/=o,a/=o);let l=Math.sin(i.gier),c=Math.cos(i.gier),h=l*a-c*r,u=c*a+l*r,f=!!(s&16)&&!i.sprungalt;if(i.sprungalt=!!(s&16),i.modus==="luft")return $b(i,h,u,a,f,t,n);if(i.klett)if(s&2||i.klett-i.y>3)i.klett=0;else{let R=t.decke(i.x,i.z,i.y,.2,xs)-xs,S=Math.min(i.klett+.08,R,i.y+5.4*n),w=S<=i.y+.001&&i.y<i.klett;return i.vx=i.vz=0,i.y=Math.max(i.y,S),i.vy=0,i.boden=!1,i.sprint=i.zielt=!1,w?i.klett=0:i.y>=i.klett&&(i.klett=0,i.vx=l*4.6,i.vz=c*4.6,i.vy=1.6),i.fall=0,0}if(s&1&&s&16&&!i.boden&&i.vy<4.5&&!i.wasser){let R=i.x+l*.72,S=i.z+c*.72,w=t.boden(R,S,i.y+1.6,.12,0),z=w.y-i.y;if(z>.62&&z<1.6&&t.decke(R,S,w.y+.05,.25,xs)>=w.y+xs&&t.decke(i.x,i.z,i.y,.2,xs)>w.y+1)return i.klett=w.y,i.duck=!1,0}i.zielt=!!(s&256);let d=!!(s&32);d?i.duck=!0:i.duck&&t.decke(i.x,i.z,i.y,dh,xs)>i.y+xs&&(i.duck=!1);let g=Math.hypot(i.vx,i.vz);d&&!i.rutschalt&&i.boden&&g>5.4&&(i.rutsch=.95),i.rutschalt=d,!d||!i.boden||f?i.rutsch=0:i.rutsch=Math.max(0,i.rutsch-n),i.sprint=!!(s&64)&&a>.3&&!i.duck&&!i.zielt,i.rutsch>0&&g>.5&&(h=i.vx/g,u=i.vz/g);let _=i.rutsch>0?Vs.ducken+(Vs.rutsch-Vs.ducken)*Math.min(1,i.rutsch*1.6):i.wasser?Vs.wasser:i.duck?Vs.ducken:i.zielt?Vs.zielen:i.sprint?Vs.sprint:Vs.gehen,m=i.boden?14:3.2,p=1-Math.exp(-m*n);i.vx+=(h*_-i.vx)*p,i.vz+=(u*_-i.vz)*p,f&&i.boden&&(i.vy=7,i.boden=!1);let y=Math.max(1,Math.ceil(Math.hypot(i.vx,i.vz)*n/.25)),v=Rm(i);for(let R=0;R<y;R++){let S=i.x,w=i.z;i.x+=i.vx*n/y,i.z+=i.vz*n/y,t.wagen&&Am(i,t.wagen.values()),t.schieben(i,dh,v);let z=i.boden&&t.g.hoehe(i.x,i.z)>i.y+.02,D=t.boden(i.x,i.z,i.y);if(D.y>i.y+.6||z&&t.g.steil(i.x,i.z)>.42&&t.g.hoehe(i.x,i.z)>i.y&&D.teil===null){D.y>i.y+.6+1.5,i.x=S,i.z=w,i.vx*=.5,i.vz*=.5;break}}i.vy-=19*n,i.vy<-42&&(i.vy=-42);let x=i.y+i.vy*n;if(i.vy>0){let R=t.decke(i.x,i.z,i.y,dh,v);x+v>R&&(x=Math.max(i.y,R-v),i.vy=0)}let b=t.boden(i.x,i.z,Math.max(i.y,x),.3,i.boden?.6:.25),M=0;x<=b.y||i.boden&&i.vy<=0&&i.y-b.y<.55?(i.boden||(M=-i.vy),x=b.y,i.vy=0,i.boden=!0):i.boden=!1,i.wasser=x<-1.05&&b.y<-1.05,(i.wasser||x<-1.1)&&b.y<-1.1&&t.g.hoehe(i.x,i.z)!==-1e3&&(x=Math.max(x,-1.1),i.vy=Math.max(i.vy,0),i.boden=!0,i.wasser=!0),i.y=x;let T=505;return i.x=Math.max(-T,Math.min(T,i.x)),i.z=Math.max(-T,Math.min(T,i.z)),i.fall=M,M}function $b(i,e,t,n,s,r,a){let o=Math.max(r.g.hoehe(i.x,i.z),0),l=i.y-o;!i.gleiter&&(l<62||s&&l<260)?i.gleiter=!0:i.gleiter&&s&&l>70&&(i.gleiter=!1);let c=Math.max(0,-i.neig),h=i.gleiter?15:13+c*8,u=i.gleiter?6.5+c*2.5:24+c*16,f=1-Math.exp(-2.2*a);i.vx+=(e*h-i.vx)*f,i.vz+=(t*h-i.vz)*f,i.vy+=(-u-i.vy)*f,i.x+=i.vx*a,i.z+=i.vz*a,i.x=Math.max(-505,Math.min(505,i.x)),i.z=Math.max(-505,Math.min(505,i.z)),r.schieben(i,dh,xs,.1);let d=i.y+i.vy*a,g=r.boden(i.x,i.z,i.y,.3,.2),_=g.y<-1.1&&r.g.hoehe(i.x,i.z)!==-1e3?-1.1:g.y;return d<=_?(i.y=_,i.vy=0,i.modus="fuss",i.gleiter=!1,i.boden=!0,i.fall=0,-1):(i.y=d,i.boden=!1,0)}function qi(i,e){let t=Math.cos(e);return[Math.sin(i)*t,Math.sin(e),Math.cos(i)*t]}function kf(i,e,t){let n=qi(i.gier,i.neig),s=Math.sin(i.gier),r=Math.cos(i.gier),a=e?1.25:2.15,o=e?.42:.47,l=Rm(i)-.05,c=[i.x,i.y+l,i.z],h=[c[0]-r*o-n[0]*a,c[1]+.12-n[1]*a,c[2]+s*o-n[2]*a],u=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],f=Math.hypot(u[0],u[1],u[2]),d=t?Math.max(.25,Math.min(f,t.strahl(c,[u[0]/f,u[1]/f,u[2]/f],f+.25,!1).t-.25)):f;return[c[0]+u[0]/f*d,c[1]+u[1]/f*d,c[2]+u[2]/f*d]}function Nf(i,e){let t=new at,n=[0,1,2].map(s=>i.reduce((r,a)=>r+a[s],0)/i.length);return t.setAttribute("position",new Je(i.flatMap(s=>s.map((r,a)=>n[a]+(r-n[a])*.95)),3)),t.setIndex(e),new ve(t,new Ut({transparent:!0,side:Pt,depthTest:!1,depthWrite:!1,fog:!1}))}function Cm(i){let e=new ht,t=[0,1,2,0,2,3];if(i==="wand")for(let n=0;n<9;n++){let s=-2+n%3*4/3,r=n/3|0;e.add(Nf([[s,r,0],[s+4/3,r,0],[s+4/3,r+1,0],[s,r+1,0]],t))}else for(let n=0;n<4;n++){let s=n%2?2:-2,r=n>1?2:-2,a=i==="rampe"?o=>(2-o)*3/4+.04:()=>.03;i==="dach"?e.add(Nf([[s,.04,r],[0,.04,r],[0,1.54,0],[s,.04,0]],t)):e.add(Nf([[s,a(r),r],[0,a(r),r],[0,a(0),0],[s,a(0),0]],t))}return e.children.forEach((n,s)=>{n.userData.feld=s,n.renderOrder=8}),e}function zm(i,e,t,n){let s=qi(i.gier,Math.max(-.9,Math.min(.9,i.neig))),r=3,a=i.x+s[0]*r,o=i.z+s[2]*r,l=Math.floor(a/4),c=Math.floor(o/4),h=(Math.round(i.gier/(Math.PI/2))%4+4)%4,u=(h+2+t)%4,f=i.y+.3+(i.neig>.45?3:i.neig<-.62&&i.y>3?-3:0),d=Math.round((e==="boden"?i.y+(i.neig>.25?3:0):f-.3)/3)*3;if(e==="wand"){let g=Math.sin(i.gier),_=Math.cos(i.gier);if((h+t)%2===1)return{x:g>=0?Math.ceil((i.x+.6)/4)*4:Math.floor((i.x-.6)/4)*4,y:d,z:Math.floor(i.z/4+_*.12)*4+2,d:1};let p=_>=0?Math.ceil((i.z+.6)/4)*4:Math.floor((i.z-.6)/4)*4;return{x:Math.floor(i.x/4+g*.12)*4+2,y:d,z:p,d:0}}return{x:l*4+2,y:d,z:c*4+2,d:e==="rampe"?u:0}}var Wo=(i,e)=>`${i==="wand"?"w"+e.d%2:i==="boden"?"b":"r"}:${e.x}:${e.y}:${e.z}`;function Xb(i,e,t,n){let s=t.g,r=e==="wand"?i.d%2?[[0,-2],[0,2],[0,0]]:[[-2,0],[2,0],[0,0]]:[[-2,-2],[2,-2],[-2,2],[2,2],[0,0]],a=1e9;for(let[l,c]of r){let h=s.hoehe(i.x+l,i.z+c);if(h>i.y-.35&&h<i.y+3)return!0;a=Math.min(a,i.y-h)}for(let l of qb(i,e))if(n.has(l))return!0;let o=2.05;for(let l of t.nahe(i.x-o,i.z-o,i.x+o,i.z+o)){let c=zt[l.teil.t];if(!(c.natur||c.bau)&&l.y1>i.y-.4&&l.y0<i.y+(e==="boden"?.3:3.1))return!0}return!1}function qb(i,e){let t=[],n=(r,a,o)=>{t.push(`b:${r}:${a}:${o}`,`r:${r}:${a}:${o}`,`b:${r}:${a+3}:${o}`,`r:${r}:${a+3}:${o}`,`r:${r}:${a-3}:${o}`)},s=(r,a,o)=>t.push(`w1:${r-2}:${a}:${o}`,`w1:${r+2}:${a}:${o}`,`w0:${r}:${a}:${o-2}`,`w0:${r}:${a}:${o+2}`);if(e==="wand"){if(i.d%2){n(i.x-2,i.y,i.z),n(i.x+2,i.y,i.z),t.push(`w1:${i.x}:${i.y}:${i.z-4}`,`w1:${i.x}:${i.y}:${i.z+4}`);for(let r of[-2,2])for(let a of[-2,2])t.push(`w0:${i.x+r}:${i.y}:${i.z+a}`)}else{n(i.x,i.y,i.z-2),n(i.x,i.y,i.z+2),t.push(`w0:${i.x-4}:${i.y}:${i.z}`,`w0:${i.x+4}:${i.y}:${i.z}`);for(let r of[-2,2])for(let a of[-2,2])t.push(`w1:${i.x+r}:${i.y}:${i.z+a}`)}t.push(`w${i.d%2}:${i.x}:${i.y-3}:${i.z}`,`w${i.d%2}:${i.x}:${i.y+3}:${i.z}`)}else{s(i.x,i.y,i.z),s(i.x,i.y-3,i.z);for(let[r,a]of[[4,0],[-4,0],[0,4],[0,-4]])t.push(`b:${i.x+r}:${i.y}:${i.z+a}`,`r:${i.x+r}:${i.y}:${i.z+a}`,`r:${i.x+r}:${i.y-3}:${i.z+a}`,`r:${i.x+r}:${i.y+3}:${i.z+a}`,`b:${i.x+r}:${i.y+3}:${i.z+a}`);t.push(e==="boden"?`r:${i.x}:${i.y}:${i.z}`:`b:${i.x}:${i.y}:${i.z}`,`r:${i.x}:${i.y-3}:${i.z}`,`r:${i.x}:${i.y+3}:${i.z}`,`b:${i.x}:${i.y+3}:${i.z}`,`b:${i.x}:${i.y-3}:${i.z}`)}return t}function Im(i,e,t,n,s=[]){if(!Bs.includes(e)||n.has(Wo(e,i))||i.y<-3||i.y>120||Math.abs(i.x)>500||Math.abs(i.z)>500)return!1;let r=.3,a=e==="wand"?i.d%2?[i.x-.05,i.z-2+r,i.x+.05,i.z+2-r]:[i.x-2+r,i.z-.05,i.x+2-r,i.z+.05]:[i.x-2+r,i.z-2+r,i.x+2-r,i.z+2-r],o=e==="boden"?i.y-.12:i.y+.2,l=e==="boden"?i.y-.02:i.y+2.8;for(let c of t.nahe(...a)){let h=zt[c.teil.t];if(!(h.bau||h.natur)&&c.y1>o&&c.y0<l)return!1}return Xb(i,e,t,n)}var ii=[{id:"gewoehnlich",name:"Gew\xF6hnlich",farbe:"#9aa3ab"},{id:"ungewoehnlich",name:"Ungew\xF6hnlich",farbe:"#58b84a"},{id:"selten",name:"Selten",farbe:"#3f8fe8"},{id:"episch",name:"Episch",farbe:"#a45be0"},{id:"legendaer",name:"Legend\xE4r",farbe:"#eda53a"},{id:"mythisch",name:"Mythisch",farbe:"#ff5a6e"}],xt={pistole:{name:"Pistole",schaden:25,takt:.16,magazin:14,laden:1.3,mun:"leicht",streu:.012,weit:60,kopf:1.75,bau:26,rueck:.01},mp:{name:"Maschinenpistole",schaden:16,takt:.075,magazin:30,laden:1.9,mun:"leicht",streu:.03,weit:45,auto:!0,kopf:1.5,bau:20,rueck:.006},sturmgewehr:{name:"Sturmgewehr",schaden:31,takt:.18,magazin:30,laden:2.2,mun:"mittel",streu:.014,weit:120,auto:!0,kopf:1.5,bau:32,rueck:.009},schrotflinte:{name:"Schrotflinte",schaden:10.5,kugeln:9,takt:.85,magazin:6,laden:3.2,mun:"schrot",streu:.055,weit:16,kopf:1.6,bau:9,rueck:.03},scharfschuetze:{name:"Scharfsch\xFCtzengewehr",schaden:100,takt:1.4,magazin:3,laden:2.8,mun:"schwer",streu:.045,zielstreu:6e-4,weit:400,kopf:2.2,bau:100,rueck:.04,fern:!0},raketenwerfer:{name:"Raketenwerfer",schaden:95,takt:1.2,magazin:1,laden:3,mun:"rakete",streu:.006,weit:300,kopf:1,bau:330,rueck:.035,rakete:!0}};var _s={verband:{name:"Verband",zeit:3,leben:15,bis:75,stapel:15,menge:5},medikit:{name:"Medikit",zeit:8,leben:100,bis:100,stapel:3,menge:1},schild_klein:{name:"Kleiner Schildtrank",zeit:2,schild:25,bis:50,stapel:6,menge:3},schild_gross:{name:"Gro\xDFer Schildtrank",zeit:5,schild:50,bis:100,stapel:3,menge:1}},$o={leicht:["Leichte Munition",30],mittel:["Mittlere Munition",20],schrot:["Schrotpatronen",8],schwer:["Schwere Munition",6],rakete:["Raketen",2]},Pm={holz:"Holz",stein:"Stein",metall:"Metall"};var Yb=[300,500,800,1200,1800,2600],X=(i,e,t,n,s={})=>({id:i,name:e,stufe:t,art:n,preis:Yb[t],...s}),Ea=[X("rekrut","Rekrut Milo",0,"outfit",{start:!0}),X("rekrutin","Rekrutin Ida",0,"outfit",{start:!0}),X("felix","Felix",5,"outfit",{gang:"felix"}),X("felix_kapuze","Felix \u2013 Kapuzenpulli",3,"outfit",{gang:"felix"}),X("felix_gamer","Felix \u2013 Zockernacht",4,"outfit",{gang:"felix"}),X("felix_winter","Felix \u2013 Wintertag",3,"outfit",{gang:"felix"}),X("knochenmann","Knochenmann",3,"outfit"),X("glanzstern","Glanzstern",4,"outfit"),X("buehnenstern","B\xFChnenstern",3,"outfit"),X("sturmjarl","Sturmjarl",5,"outfit"),X("karminexo","Magenta-Exo",5,"outfit"),X("exopilot","Exo-Pilot",4,"outfit"),X("eisenregent","Eisenregent",5,"outfit"),X("raplegende","Raplegende",4,"outfit"),X("neonlaeufer","Neonl\xE4ufer",3,"outfit"),X("strassenkoenig","Stra\xDFenk\xF6nig",2,"outfit"),X("astronaut","Raumpionier",3,"outfit"),X("astronaut_jj","Missionsastronaut",4,"outfit"),X("sternenforscher","Sternenforscher",2,"outfit"),X("ninja","Schattenninja",3,"outfit"),X("ritter","Ritter",3,"outfit"),X("koenig","K\xF6nig",4,"outfit"),X("roboter","Roboter R-7",3,"outfit"),X("pirat","Pirat",2,"outfit"),X("feuerwehr","Feuerwehr",1,"outfit"),X("agent","Geheimagent",2,"outfit"),X("forscherin","Forscherin",1,"outfit"),X("sportler","Sportler",1,"outfit"),X("zockerin","Zockerin",2,"outfit"),X("waldwaechterin","Waldw\xE4chterin",3,"outfit"),X("eiskrieger","Eiskrieger",4,"outfit"),X("lavakrieger","Lavakrieger",4,"outfit"),X("samurai","Samurai",4,"outfit"),X("rubina","Rubina",3,"outfit"),X("jaro","Jaro",3,"outfit"),X("leander","Leander",2,"outfit"),X("goldritter","Goldritter",5,"outfit"),X("knochenwacht","Knochenwacht",4,"outfit"),X("rostbart","K\xE4pt\u2019n Rostbart",5,"outfit"),X("sonnenklinge","Sonnenklinge",5,"outfit"),X("picke_standard","Standardhacke",0,"picke",{start:!0}),X("picke_laserhammer","Laserhammer",4,"picke"),X("picke_kristall","Kristallhacke",3,"picke"),X("picke_goldhammer","Goldhammer",4,"picke"),X("picke_drache","Drachenhacke",4,"picke"),X("picke_neonschwert","Neonschwert",3,"picke"),X("picke_feuer","Feuerhacke",3,"picke"),X("picke_eis","Eishacke",2,"picke"),X("picke_roboterarm","Roboterarm",3,"picke"),X("picke_knochen","Knochenhacke",1,"picke"),X("picke_sturmhammer","Sturmhammer",5,"picke"),X("gleiter_standard","Standardgleiter",0,"gleiter",{start:!0}),X("gleiter_ufo","Ufo",4,"gleiter"),X("gleiter_feuerdrache","Feuerdrache",5,"gleiter"),X("gleiter_jetpack","Jetpack",3,"gleiter"),X("gleiter_rakete","Rakete",3,"gleiter"),X("gleiter_flugmotorrad","Flugmotorrad",4,"gleiter"),X("gleiter_kristall","Kristallgleiter",2,"gleiter"),X("gleiter_schwebe","Schwebebrett",2,"gleiter"),X("ruck_keins","Kein Rucksack",0,"ruecken",{start:!0,leer:!0}),X("ruck_rucksack","Rucksack",0,"ruecken",{start:!0}),X("ruck_kristallfluegel","Kristallfl\xFCgel",4,"ruecken"),X("ruck_lichtfluegel","Lichtfl\xFCgel",5,"ruecken"),X("ruck_aeonwuerfel","\xC4onw\xFCrfel",3,"ruecken"),X("ruck_schild","Wappenschild",2,"ruecken"),X("ruck_gitarre","Gitarre",2,"ruecken"),X("ruck_kaetzchen","K\xE4tzchen",3,"ruecken"),X("ruck_raketenduesen","Raketend\xFCsen",3,"ruecken"),X("auto_buggy","W\xFCstenbuggy",5,"fahrzeug",{wagen:"buggy",form:"buggy"}),X("auto_motocross","Motocross Blau",4,"fahrzeug",{wagen:"dirtbike",form:"motocross"}),X("auto_rennquad","Quad Rennrot",4,"fahrzeug",{wagen:"quad",form:"rennquad"}),X("auto_flitzer","Flitzer Rot",5,"fahrzeug",{wagen:"sportwagen",form:"flitzer",zu:!0}),X("auto_coupe","Coup\xE9 Blau",4,"fahrzeug",{wagen:"sportwagen",form:"coupe",zu:!0}),X("auto_kleinwagen","Kleinwagen Himmelblau",1,"fahrzeug",{wagen:"auto",form:"kleinwagen",zu:!0}),X("auto_kompakt","Kompaktwagen Gelb",1,"fahrzeug",{wagen:"auto",form:"kompakt",zu:!0}),X("auto_limousine","Limousine Bronze",2,"fahrzeug",{wagen:"auto",form:"limousine",zu:!0}),X("auto_kombi","Kombi Petrol",2,"fahrzeug",{wagen:"auto",form:"kombi",zu:!0}),X("auto_familienbus","Familienbus Weinrot",2,"fahrzeug",{wagen:"gelaende",form:"familienbus",zu:!0}),X("auto_wildfang","Wildfang Schwarz",3,"fahrzeug",{wagen:"gelaende",form:"wildfang",zu:!0}),X("auto_pritsche","Pritschenwagen Gr\xFCn",3,"fahrzeug",{wagen:"gelaende",form:"pritsche",zu:!0}),X("auto_stadtgelaende","Stadtgel\xE4ndewagen",3,"fahrzeug",{wagen:"gelaende",form:"stadtgelaende",zu:!0}),X("auto_gelaende","Gel\xE4ndewagen Sand",0,"fahrzeug",{start:!0,wagen:"gelaende",lack:"#c9a25a"}),X("auto_gelaende_wald","Gel\xE4ndewagen Wald",1,"fahrzeug",{wagen:"gelaende",lack:"#4c7a48"}),X("auto_sport_rot","Sportwagen Rubin",3,"fahrzeug",{wagen:"sportwagen",lack:"#cf2f2a"}),X("auto_sport_nacht","Sportwagen Nacht",4,"fahrzeug",{wagen:"sportwagen",lack:"#24243a"}),X("auto_monster","Monstertruck Gift",4,"fahrzeug",{wagen:"monstertruck",lack:"#4fae42"}),X("auto_monster_glut","Monstertruck Glut",5,"fahrzeug",{wagen:"monstertruck",lack:"#e0591f"}),X("auto_quad","Quad Welle",2,"fahrzeug",{wagen:"quad",lack:"#2f78d8"}),X("auto_quad_sonne","Quad Sonne",1,"fahrzeug",{wagen:"quad",lack:"#e8b52f"}),X("auto_dirtbike","Dirtbike Orange",2,"fahrzeug",{wagen:"dirtbike",lack:"#ea6a26"}),X("auto_dirtbike_weiss","Dirtbike Frost",2,"fahrzeug",{wagen:"dirtbike",lack:"#e8eef2"}),X("auto_hover","Hover-Car Violett",5,"fahrzeug",{wagen:"hover",lack:"#7a4fd0"}),X("auto_hover_minze","Hover-Car Minze",4,"fahrzeug",{wagen:"hover",lack:"#48c9a4"}),X("emote_winken","Winken",0,"emote",{start:!0}),X("emote_jubel","Jubeln",0,"emote",{start:!0}),X("emote_schritttanz","Schritttanz",1,"emote",{dauer:0}),X("emote_wellentanz","Wellentanz",2,"emote",{dauer:0}),X("emote_roboter","Robotertanz",3,"emote",{dauer:0}),X("emote_drehsprung","Drehsprung",3,"emote",{dauer:0}),X("emote_lachen","Lachen",1,"emote"),X("emote_siegerpose","Siegerpose",2,"emote"),X("emote_luftgitarre","Luftgitarre",3,"emote",{dauer:0,musik:!0}),X("emote_schlagzeug","Luftschlagzeug",2,"emote",{dauer:0,musik:!0}),X("emote_huhn","H\xFChnertanz",1,"emote",{dauer:0}),X("emote_gruppe","Kreistanz (Gruppe)",4,"emote",{dauer:0,gruppe:!0}),X("emote_felix","Felix-Schwung",5,"emote",{dauer:0}),X("schuh_original","Originalschuhe",0,"schuhe",{start:!0,leer:!0}),X("schuh_rot","Rote Renner",1,"schuhe",{farbe:"#d8322c"}),X("schuh_gold","Goldl\xE4ufer",4,"schuhe",{farbe:"#e8b43a"}),X("schuh_neon","Neontreter",3,"schuhe",{farbe:"#38f0c0",glut:1}),X("schuh_nacht","Nachtschatten",2,"schuhe",{farbe:"#22222c"}),X("schuh_himmel","Himmelsst\xFCrmer",2,"schuhe",{farbe:"#4a9cf0"}),X("lack_keiner","Ohne Lackierung",0,"waffenlack",{start:!0,leer:!0}),X("lack_lava","Lava",4,"waffenlack",{farbe:"#ff5a22",muster:1}),X("lack_eis","Eisblume",3,"waffenlack",{farbe:"#8fdcff",muster:2}),X("lack_gold","Blattgold",5,"waffenlack",{farbe:"#f0c040",muster:0}),X("lack_tarn","Waldtarn",1,"waffenlack",{farbe:"#5f7a42",muster:3}),X("lack_neon","Neonstreif",3,"waffenlack",{farbe:"#ff3ac0",muster:4}),X("lack_kristall","Kristall",2,"waffenlack",{farbe:"#a07aff",muster:2}),X("land_staub","Staubwolke",0,"landung",{start:!0,farbe:"#cbb892"}),X("land_blitz","Blitzschlag",4,"landung",{farbe:"#8fd0ff"}),X("land_blumen","Bl\xFCtenregen",2,"landung",{farbe:"#ff9ac8"}),X("land_feuer","Feuerring",3,"landung",{farbe:"#ff7a2a"}),X("land_konfetti","Konfetti",1,"landung",{farbe:"#ffd84a"}),X("land_sterne","Sternenstaub",5,"landung",{farbe:"#ffe9a0"}),X("sieg_faust","Faust zum Himmel",0,"sieg",{start:!0}),X("sieg_verbeugung","Verbeugung",1,"sieg"),X("sieg_salto","Freudensalto",3,"sieg"),X("sieg_krone","Kr\xF6nung",5,"sieg"),X("sieg_tanz","Siegestanz",2,"sieg")],Zt=Object.fromEntries(Ea.map(i=>[i.id,i])),Uf=[["outfit","Outfits"],["picke","Spitzhacken"],["gleiter","Gleiter"],["fahrzeug","Fahrzeuge"],["emote","Emotes"],["ruecken","R\xFCcken"],["schuhe","Schuhe"],["waffenlack","Waffenlacke"],["landung","Landeeffekte"],["sieg","Siegesanimationen"]];var wE="46m 47m 47w 48m 48w 49m 49w 50m 50w 51m 51w 52m 52w 53m 53w 54m 54w 55m 55w 57m".split(" ").map(i=>"alltag_"+i);var Yi={splitter:3,offen:9,nachschub:9,schmieden:3,weite:7,halten:90,dauer:900,wieder:6,hilfe:[{jaeger:5,ab:150,bot:.4},{jaeger:9,ab:95,bot:.65},{jaeger:16,ab:60,bot:1},{jaeger:26,ab:35,bot:1}]},Er=[["tanke","Tanke 7","Die Laternen leuchten wieder. Hier fiel der erste Splitter vom Himmel."],["lindenhain","Lindenhain","Die Familien kehren in ihre H\xE4user zur\xFCck."],["goldacker","Goldacker","Das Korn w\xE4chst wieder, seit der Sturm hier schweigt."],["spiegelsee","Spiegelsee","Im klaren Wasser sieht man, wie die Krone einst zerbrach."],["muschelbucht","Muschelbucht","Die ersten Boote laufen wieder aus."],["fluesterwald","Fl\xFCsterwald","Die B\xE4ume erz\xE4hlen, wer den Sturm geweckt hat."],["altwerk","Altwerk","In den Hallen lagen Pl\xE4ne f\xFCr eine Maschine, die Wetter macht."],["stahlwerk","Stahlwerk Nord","Hier wurde die Sturmmaschine gegossen."],["sturmspitze","Sturmspitze","Vom Gipfel aus sieht man zum ersten Mal wieder den Himmel."],["anlage","Anlage Null","Die Sturmmaschine steht still. Jemand hat sie absichtlich gestartet."],["kronstadt","Kronstadt","Die Krone ist heil, die Insel ist frei."]].map(([i,e,t],n)=>({id:i,name:e,text:t,ab:(n+1)*(n+6)/2,lohn:100+n*25})),mh=(i=0)=>Er.filter(e=>i>=e.ab).length,ys={krone:["Kronenjagd",1],kronentrupp:["Kronenjagd Trupp",4],solo:["Solo",1],duo:["Duo",2],trupp:["Trupp",4],duell:["1 gegen 1",1],schnell:["Schnelles Gefecht",1],uebung:["\xDCbungsinsel",1]};var vh={klar:{oben:"#0f52cf",horizont:"#9fd6fb",sonne:"#ffeccb",kraft:3.5,himmel:"#b9dcff",erde:"#9c9068",hell:1.15,nebel:7e-4,wolken:.43,hoch:.8,dreh:.7,regen:0},abend:{oben:"#3350ae",horizont:"#ffbd86",sonne:"#ffb768",kraft:3.5,himmel:"#d5bfe6",erde:"#a07458",hell:1.1,nebel:9e-4,wolken:.52,hoch:.36,dreh:2.3,regen:0},bedeckt:{oben:"#5d86b4",horizont:"#cfdfea",sonne:"#fff3e2",kraft:2.5,himmel:"#d2e2f2",erde:"#80806a",hell:1.25,nebel:.0014,wolken:.66,hoch:.8,dreh:-.6,regen:0},regen:{oben:"#42566e",horizont:"#a3b4c4",sonne:"#e6eefa",kraft:1.5,himmel:"#b6c8dc",erde:"#6a6f66",hell:1.3,nebel:.0024,wolken:.82,hoch:.8,dreh:.2,regen:1}},Aa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*rau(p);p=p*2.03+vec2(7.1,3.7);a*=0.5;}return s;}
`,Of=`uniform vec3 uOben,uHor,uSonne,uSf;uniform float uWolken,uArt,uMisch,uHz;uniform sampler2D uWa,uWb;
vec4 wolke2(vec3 r){vec2 q=r.xz/(r.y+0.12)*1.1;float w=fbm(q*1.5+uHz*0.006),w2=fbm(q*1.5+uHz*0.006+uSonne.xz*0.16);float d=smoothstep(1.0-uWolken,1.0-uWolken+0.28,w);float li=clamp(0.72+(w-w2)*2.2,0.45,1.15);vec3 c=mix(uHor*0.8,mix(vec3(1.0),uSf,0.35),li);return vec4(c,1.0)*d*0.88;}
vec3 himmelfarbe(vec3 r,float sch){float h=max(r.y,0.0);vec3 c=mix(uHor,uOben,pow(h,0.5));float s=max(dot(r,uSonne),0.0);
c+=uSf*(pow(s,48.0)*0.2+pow(s,7.0)*0.12);vec4 w=vec4(0.0);if(r.y>0.004){vec2 u=r.xz/(1.0+r.y)*0.4808+0.5;w=uArt>0.5?mix(texture2D(uWa,u),texture2D(uWb,u),uMisch):wolke2(r);w*=smoothstep(0.004,0.11,r.y);}
c+=uSf*pow(s,1400.0)*22.0*sch*(1.0-w.a);return c*(1.0-w.a)+w.rgb;}`,Zb=`precision highp float;precision highp sampler3D;in vec2 vU;out vec4 aus;uniform sampler3D uR;uniform vec3 uOben,uHor,uSonne,uSf;uniform float uWolken,uT;uniform int uN;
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
float al=1.0-tr;if(tg>0.0){float f=1.0-exp(-max(tm/tg-900.0,0.0)*0.00034);li=mix(li,uHor*al,f*0.8);}aus=vec4(li,al);}`,Tr=8,Ta=class{constructor(e,t){this.szene=e,this.renderer=t,this.uni={uOben:{value:new ce},uHor:{value:new ce},uSonne:{value:new P(0,1,0)},uSf:{value:new ce},uHz:{value:0},uWolken:{value:.4},uArt:{value:0},uMisch:{value:0},uWa:{value:null},uWb:{value:null}},this.kuppel=new ve(new fo(900,48,32),new st({side:pn,depthWrite:!1,fog:!1,uniforms:{...this.uni,uSch:{value:1}},vertexShader:"varying vec3 vR;void main(){vR=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.0);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vR;uniform float uSch;${Aa}${Of}
      void main(){vec3 r=normalize(vR);vec3 c=himmelfarbe(r,uSch);float k=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));gl_FragColor=vec4(c+(k-0.5)/200.0,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.kuppel.frustumCulled=!1,this.kuppel.renderOrder=-10,this.lichter=[0,1,2].map(()=>new Hi(16777215,0)),this.sonne=this.lichter[0],this.himmel=new _o(16777215,8947848,1.5),this.richtung=this.uni.uSonne.value,e.add(this.kuppel,this.himmel);for(let n of this.lichter)e.add(n,n.target);e.fog=new ao(16777215,.001),this.takt=0}setze(e){let t=this.w=vh[e]||vh.klar;this.name=e,this.uni.uOben.value.set(t.oben),this.uni.uHor.value.set(t.horizont),this.uni.uSf.value.set(t.sonne),this.uni.uWolken.value=t.wolken,this.richtung.set(Math.cos(t.dreh)*Math.cos(t.hoch),Math.sin(t.hoch),Math.sin(t.dreh)*Math.cos(t.hoch));for(let o of this.lichter)o.color.set(t.sonne);this.sonne.intensity=t.kraft,this.himmel.color.set(t.himmel),this.himmel.groundColor.set(t.erde),this.himmel.intensity=t.hell,this.szene.fog.color.set(t.horizont),this.szene.fog.density=t.nebel,this.wolkenBauen();let n=new _a(this.renderer),s=new Ei,r=this.kuppel.clone();r.scale.setScalar(.05),s.add(r);let a=new ve(new hr(40,24).rotateX(-Math.PI/2),new Ut({color:t.erde}));a.position.y=-3,s.add(a),this.umgebung?.dispose(),this.kuppel.material.uniforms.uSch.value=.1,this.umgebung=n.fromScene(s,.02),this.kuppel.material.uniforms.uSch.value=1,this.szene.environment=this.umgebung.texture,this.szene.environmentIntensity=.5,n.dispose()}wolkenBauen(){let e=this.stufe=Ye().himmel|0;this.uni.uArt.value=e?1:0;for(let l of this.ziele||[])l.dispose();if(this.ziele=null,!e)return;let t=[0,1024,1536,2048][e];this.ziele=[0,1,2].map(()=>new lt(t,t,{type:Vt,depthBuffer:!1}));let{uOben:n,uHor:s,uSonne:r,uSf:a,uWolken:o}=this.uni;this.marsch||=Wi(Zb,{uR:{value:hm(this.renderer)},uOben:n,uHor:s,uSonne:r,uSf:a,uWolken:o,uT:{value:0},uN:{value:32}}),this.marsch.uniforms.uN.value=[0,26,44,72][e],this.kachel=0;for(let[l,c]of this.ziele.entries())l<2&&(this.marsch.uniforms.uT.value=this.uni.uHz.value+l*1.1,di(this.renderer,this.marsch,c));this.marsch.uniforms.uT.value=this.uni.uHz.value+2.2,this.tausch()}tausch(){this.uni.uWa.value=this.ziele[0].texture,this.uni.uWb.value=this.ziele[1].texture,this.uni.uMisch.value=0}wolkenSchritt(e){if(!this.ziele||(this.takt+=e,this.takt<1/60))return;this.takt=0;let t=this.ziele[2],n=t.width/Tr,s=this.kachel++;t.scissorTest=!0,t.scissor.set(s%Tr*n,Math.floor(s/Tr)*n,n,n),di(this.renderer,this.marsch,t),t.scissorTest=!1,this.uni.uMisch.value=this.kachel/(Tr*Tr),!(this.kachel<Tr*Tr)&&(this.kachel=0,this.ziele.push(this.ziele.shift()),this.marsch.uniforms.uT.value+=1.1,this.tausch())}schatten(e,t=0){let n=rm[e],s=n?.[0]||0,r=n?t?[t]:n[1]:[];this.stufe!==void 0&&this.stufe!==(Ye().himmel|0)&&this.setze(this.name),this.kaskaden=[],this.lichter.forEach((a,o)=>{let l=r[o],c=a.shadow.camera;a.castShadow=!!l,a.visible=o===0||!!l,a.shadow.map?.dispose(),a.shadow.map=null,l&&(a.shadow.mapSize.set(s,s),Object.assign(c,{left:-l,right:l,top:l,bottom:-l,near:1,far:420+l}),c.updateProjectionMatrix(),a.shadow.bias=t?-2e-4:[-12e-5,-2e-4,-5e-4][o],a.shadow.normalBias=t?.02:[.028,.07,.25][o],a.shadow.autoUpdate=o<1,a.shadow.needsUpdate=!0,this.kaskaden.push({l:a,w:l,korn:2*l/s,i:o}))}),this.bildnr=0}folgen(e,t,n){this.uni.uHz.value+=n,this.kuppel.position.copy(e.position),this.wolkenSchritt(n);let s=Kb.set(0,0,0),r=this.bildnr++;e.getWorldDirection(s),s.y=0,s.normalize(),gh.set(0,1,0).cross(this.richtung).normalize(),Ff.crossVectors(this.richtung,gh);for(let{l:a,w:o,korn:l,i:c}of this.kaskaden||[]){if(r>2&&c&&(r+c)%(c===1?2:6))continue;let h=a.target.position.set(t.x,t.y,t.z).addScaledVector(s,o*(c?.4:.55)),u=h.dot(gh),f=h.dot(Ff);h.addScaledVector(gh,Math.round(u/l)*l-u).addScaledVector(Ff,Math.round(f/l)*l-f),a.position.copy(h).addScaledVector(this.richtung,210+o*.5),a.target.updateMatrixWorld(),a.shadow.needsUpdate=!0}}entfernen(){this.umgebung?.dispose();for(let e of this.ziele||[])e.dispose();this.marsch?.dispose();for(let e of this.lichter)e.shadow.map?.dispose()}},Kb=new P,gh=new P,Ff=new P;function Bf(i,e){if(e===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ma||e===Po){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ma)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var xh=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ds.extractUrlBase(e);a=ds.resolveURL(c,this.path)}else a=ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ha(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Um){try{a[nt.KHR_BINARY_GLTF]=new ld(e)}catch(u){s&&s(u);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:a[u]=new $f;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[u]=new cd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[u]=new hd;break;case nt.KHR_MESH_QUANTIZATION:a[u]=new ud;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wf=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fr(h),c.distance=u;break;case"spot":c=new bo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},$f=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},qf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(o,o)}return Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],dn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Xt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(o[0],o[1],o[2],dn),Promise.all(r)}},Qf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ed=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(o[0],o[1],o[2],dn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Xt)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},sd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},rd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ad=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},od=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==mi.TRIANGLES&&c.mode!==mi.TRIANGLE_STRIP&&c.mode!==mi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new Ae,m=new P,p=new Nt,y=new P(1,1,1),v=new Ps(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,_.compose(m,p,y));for(let x in l)if(x==="_COLOR_0"){let b=l[x];v.instanceColor=new Hn(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);At.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Um="glTF",Xo=12,Dm={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Um)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Xo,r=new DataView(e,Xo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Dm.JSON){let c=new Uint8Array(e,Xo+a,o);this.content=n.decode(c)}else if(l===Dm.BIN){let c=Xo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=dd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=dd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ra[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},o,c,dn,f)})})}},hd=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ud=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},_h=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,y=1-m,v=p-f+u;for(let x=0;x!==o;x++){let b=a[_+x+o],M=a[_+x+l]*h,T=a[g+x+o],R=a[g+x]*h;r[x]=y*b+v*M+m*T+p*R}return r}},Jb=new Nt,fd=class extends _h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Jb.fromArray(r).normalize().toArray(r),r}},mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lm={9728:kt,9729:qt,9984:gc,9985:fa,9986:vr,9987:Cn},km={33071:ki,33648:jr,10497:Jt},Hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qb={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},Vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function Ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function nM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gf(t.attributes):e=i.indices+":"+Gf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Gf(i.targets[n]);return e}function Gf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rM=new Ae,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new xo(this.options.manager):this.textureLoader=new Mo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ha(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ar(r,o,s),Zi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Hf[s.type],o=Ra[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new mt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Hf[s.type],c=Ra[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(_=new c(o,p*d,s.count*d/h),v=new ra(_,d/h),t.cache.add(y,v)),m=new aa(v,l,f%d/h,g)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),m=new mt(_,l,g);if(s.sparse!==void 0){let p=Hf.SCALAR,y=Ra[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,b=new y(a[1],v,s.sparse.count*p),M=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=b.length;T<R;T++){let S=b[T];if(m.setX(S,M[T*l]),l>=2&&m.setY(S,M[T*l+1]),l>=3&&m.setZ(S,M[T*l+2]),l>=4&&m.setW(S,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Lm[f.magFilter]||qt,h.minFilter=Lm[f.minFilter]||Cn,h.wrapS=km[f.wrapS]||Jt,h.wrapT=km[f.wrapT]||Jt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new tn(_);m.needsUpdate=!0,f(m)}),t.load(ds.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Zi(u,a),u.userData.mimeType=a.mimeType||sM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new oa,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ls,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return cn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],dn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Xt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Pt);let h=r.alphaMode||Vf.OPAQUE;if(h===Vf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Vf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new ce().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Zi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ar(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Nm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=iM(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Nm(new at,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?eM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=a[d],p,y=c[d];if(m.mode===mi.TRIANGLES||m.mode===mi.TRIANGLE_STRIP||m.mode===mi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ar(_,y):new ve(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===mi.TRIANGLE_STRIP?p.geometry=Bf(p.geometry,Po):m.mode===mi.TRIANGLE_FAN&&(p.geometry=Bf(p.geometry,ma));else if(m.mode===mi.LINES)p=new cr(_,y);else if(m.mode===mi.LINE_STRIP)p=new lr(_,y);else if(m.mode===mi.LINE_LOOP)p=new lo(_,y);else if(m.mode===mi.POINTS)p=new co(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&nM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zi(p,r),m.extensions&&Ar(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ar(s,u[0],r),u[0];let f=new ht;r.extensions&&Ar(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new It(Ju.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ti(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Ae;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new or(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=f.length;v<x;v++){let b=f[v],M=d[v],T=g[v],R=_[v],S=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,M,T,R,S);if(w)for(let z=0;z<w.length;z++)p.push(w[z])}let y=new vo(r,void 0,p);return Zi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,rM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Is:c.length>1?h=new ht:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Zi(h,r),r.extensions&&Ar(n,h,r),r.matrix!==void 0){let u=new Ae;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ht;n.name&&(r.name=s.createUniqueName(n.name)),Zi(r,n),n.extensions&&Ar(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof bn||f instanceof tn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Ws[r.path]===Ws.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Ws[r.path]){case Ws.weights:c=Ui;break;case Ws.rotation:c=Fi;break;case Ws.translation:case Ws.scale:c=Oi;break;default:switch(n.itemSize){case 1:c=Ui;break;case 2:case 3:default:c=Oi;break}break}let h=s.interpolation!==void 0?Qb[s.interpolation]:sr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ws[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fi?fd:_h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function aM(i,e,t){let n=e.attributes,s=new un;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=pd(Ra[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=pd(Ra[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new jt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Nm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=dd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Qe.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Zi(i,e),aM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?tM(i,e.targets,t):i})}function gd(i,e,t,n,s,r,a,o){let l=i.attributes.position,c=i.attributes.farbe,h=i.attributes.stoff,u=[0,0,0],f=new Map,d=0,g=i.index,_=new P,m=new P,p=new P;for(let y=0;y<g.count;y+=3){let v=g.getX(y);_.fromBufferAttribute(l,v),m.fromBufferAttribute(l,g.getX(y+1)),p.fromBufferAttribute(l,g.getX(y+2));let x=(_.x+m.x+p.x)/3,b=(_.y+m.y+p.y)/3,M=(_.z+m.z+p.z)/3,T=m.sub(_).cross(p.sub(_)).length();if(x<e-.04||x>s+.04||b<t-.04||b>r+.04||M<n-.2||M>a+.2)continue;let R=[c.getX(v),c.getY(v),c.getZ(v)];if(o&&R[2]<R[0]*1.1)continue;for(let w=0;w<3;w++)u[w]+=R[w]*T;d+=T;let S=Math.round(h.getX(v));f.set(S,(f.get(S)||0)+T)}return d>1e-6?[u.map(y=>y/d),[...f].sort((y,v)=>v[1]-y[1])[0][0]]:[[.7,.7,.7],8]}function vd(i,e,t,n,s,r){let a=new at;for(let[o,l,c]of[["position",e,3],["normal",t,3],["farbe",n,4],["stoff",s,2]]){let h=i.attributes[o],u=h.isInterleavedBufferAttribute?h.data.array.constructor:h.array.constructor,f=new mt(new u(l.length/c*h.itemSize),h.itemSize,h.normalized);for(let d=0;d<l.length/c;d++)for(let g=0;g<Math.min(c,h.itemSize);g++)f.setComponent(d,g,l[d*c+g]);a.setAttribute(o,f)}return a.setIndex(r),a}function Fm(i){for(let e of zt){let t=i[e.name];if(!t)continue;if(/^(baum|busch)/.test(e.name)){let f=i[e.name+"__f"]?.attributes.farbe;if(f)for(let d=0;d<f.count;d++)f.setW(d,.62+.38*f.getW(d))}if(!/^(wand|fenster|tuer|giebel|schaufenster|tor_blech|dach|treppe|boden|bruestung|s_)/.test(e.name))continue;let n=(...f)=>gd(t,...f),s=[],r=[],a=[],o=[],l=[],c=(f,d,g,_=1)=>{let m=new P().subVectors(f[1],f[0]),p=new P().subVectors(f[2],f[0]),y=m.cross(p).normalize(),v=s.length/3;for(let x of f)s.push(x.x,x.y,x.z),r.push(y.x,y.y,y.z),a.push(...d,_),o.push(g,0);for(let x=2;x<f.length;x++)l.push(v,v+x-1,v+x)},h=(f,d,g)=>new P(f,d,g),u=(f,d,g,_,m,p,y,v)=>{let x=[h(f,d,g),h(_,d,g),h(_,m,g),h(f,m,g),h(f,d,p),h(_,d,p),h(_,m,p),h(f,m,p)];for(let b of[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]])c(b.map(M=>x[M]),y,v,.95)};if(e.name.startsWith("giebel")){let[f,d]=n(-2,0,-.12,2,3,.12);for(let g of[.11,-.11])c(g>0?[h(-2,0,g),h(2,0,g),h(2,3,g)]:[h(2,0,g),h(-2,0,g),h(2,3,g)],f,d)}else for(let f of e.formen){let[d,g,_,m,p,y,v]=f,[x,b]=n(d,g,_,m,p,y,v==="glas");if(v==="rampe")c([h(d,g,y),h(m,g,y),h(m,p,_),h(d,p,_)],x,b),c([h(m,g-.18,y),h(d,g-.18,y),h(d,p-.18,_),h(m,p-.18,_)],x,b,.5),c([h(d,g-.18,y),h(d,g,y),h(d,p,_),h(d,p-.18,_)],x,b),c([h(m,g,y),h(m,g-.18,y),h(m,p-.18,_),h(m,p,_)],x,b);else if(v==="spitze"){let M=h(0,p,0),T=[h(d,g,y),h(m,g,y),h(m,g,_),h(d,g,_)];for(let R=0;R<4;R++)c([T[R],T[(R+1)%4],M],x,b),c([T[(R+1)%4],T[R],M],x,b,.5)}else v==="glas"?u(d,g,-.05,m,p,.05,x,b):u(d,g,_,m,p,y,x,b)}i[e.name+"__f"]=vd(t,s,r,a,o,l)}}var _d=new xh,Pn={},wt={},Rr={},bh={};async function xd(i,e){(await _d.loadAsync(i)).scene.traverse(n=>{n.isMesh&&(e[n.name]=ih(n.geometry))})}async function Om(i=()=>{}){let e=0,t=n=>(i(++e/4),n);await Promise.all([xd("modelle/welt.glb",Pn).then(()=>Fm(Pn)).then(t),xd("modelle/dinge.glb",wt).then(t),xd("modelle/fahrzeuge.glb",Rr).then(t),fetch("fahrzeugmasse.json").then(n=>n.json()).then(n=>t(Object.assign(bh,n)))])}async function Bm(i){let e=await _d.loadAsync(`modelle/wagen/${i}.glb`),t={bild:null,raeder:[]};return e.scene.traverse(n=>{n.isMesh&&(Rr[n.name]=ih(n.geometry),n.geometry.attributes.bildort&&(t.bild=n.material.map),/_rad\d+$/.test(n.name)&&t.raeder.push([n.name,n.position.clone()]))}),t}var yh=new Map;function yd(i){return yh.has(i)||yh.set(i,_d.loadAsync(`modelle/figuren/${i}.glb`).then(e=>{let t={netze:[],knochen:null,umkehr:null,bild:null,id:i};return e.scene.updateMatrixWorld(!0),e.scene.traverse(n=>{n.isSkinnedMesh&&(ih(n.geometry),n.geometry.attributes.bildort&&(t.bild=n.material.map),t.netze["L0L1L2".indexOf(n.name)/2]=n.geometry,t.knochen||=n.skeleton.bones.map(s=>({name:s.name,eltern:n.skeleton.bones.indexOf(s.parent),ort:s.position.clone()})),t.umkehr||=n.skeleton.boneInverses)}),t}).catch(e=>{throw yh.delete(i),e})),yh.get(i)}var Wt=99,Sn=(i,e,t)=>new P(i,e,t),Md=class{constructor(){this.P=[],this.N=[],this.C=[],this.S=[],this.I=[]}ecke(e){this.P.push(e[0],e[1],e[2]),this.N.push(e[3],e[4],e[5]),this.C.push(e[6],e[7],e[8],e[9]),this.S.push(e[10],e[11])}stueck(e,t,n=0,s=null,r=null){let{position:a,normal:o,farbe:l,stoff:c}=e.attributes,h=e.index,u=Math.round(Math.cos(n*Math.PI/2)),f=Math.round(Math.sin(n*Math.PI/2));for(let d=0;d<h.count;d+=3){let g=[0,1,2].map(m=>{let p=h.getX(d+m);return[a.getX(p),a.getY(p),a.getZ(p),o.getX(p),o.getY(p),o.getZ(p),l.getX(p),l.getY(p),l.getZ(p),l.getW(p),c.getX(p),c.getY(p)]});for(let m=0;m<6&&g.length;m++){let p=m%3,y=m<3?1:-1,v=t[m];if(Math.abs(v)>=Wt)continue;let x=[];for(let b=0;b<g.length;b++){let M=g[b],T=g[(b+1)%g.length],R=(M[p]-v)*y,S=(T[p]-v)*y;if(R>=0&&x.push(M),R>0&&S<0||R<0&&S>0){let w=R/(R-S);x.push(M.map((z,D)=>D>9?z:z+(T[D]-z)*w))}}g=x}if(g.length<3)continue;let _=this.P.length/3;for(let m of g){let p=[...m];if(s){let y=m[0]-s[0],v=m[2]-s[2];p[0]=y*u+v*f+r[0],p[1]=m[1]-s[1]+r[1],p[2]=v*u-y*f+r[2],p[3]=m[3]*u+m[5]*f,p[5]=m[5]*u-m[3]*f}this.ecke(p)}for(let m=2;m<g.length;m++)this.I.push(_,_+m-1,_+m)}}balken(e,t,n,s,[r,a]){let o=t.clone().sub(e).normalize(),l=Math.abs(o.y)>.99?Sn(1,0,0):Sn(0,1,0).cross(o).normalize(),c=o.clone().cross(l),h=[];for(let u of[e,t])for(let[f,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])h.push(u.clone().addScaledVector(l,f*n/2).addScaledVector(c,d*s/2));for(let u of[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]]){let[f,d,g,_]=u.map(y=>h[y]),m=d.clone().sub(f).cross(g.clone().sub(f)).normalize(),p=this.P.length/3;for(let y of[f,d,g,_])this.ecke([y.x,y.y,y.z,m.x,m.y,m.z,...r,.95,a,0]);this.I.push(p,p+1,p+2,p,p+2,p+3)}}};function oM(i,e,t,n){let s=new Set(vs(t,9)),r=4/3;for(let a=0;a<9;a++){if(s.has(a))continue;let o=a%3,l=a/3|0;i.stueck(e,[o?-2+o*r:-Wt,l||-Wt,-Wt,o<2?-2+(o+1)*r:Wt,l<2?l+1:Wt,Wt])}for(let a=0;a<3;a++)for(let o=0;o<3;o++){let l=a*3+o,c=s.has(l),h=-2+(o+1)*r;o<2&&c!==s.has(l+1)&&i.balken(Sn(h,a-(a?.06:0),0),Sn(h,a+1+(a<2?.06:0),0),.12,.21,n),a<2&&c!==s.has(l+3)&&i.balken(Sn(h-r-(o?.05:0),a+1,0),Sn(h+(o<2?.05:0),a+1,0),.215,.12,n)}}function lM(i,e,t,n,s){let r=new Set(vs(t,4)),a=-.07;for(let o of vs(~t&15,4))i.stueck(e,[o%2?0:-Wt,-Wt,o>1?0:-Wt,o%2?Wt:0,Wt,o>1?Wt:0]);for(let[o,l,c]of[[0,1,Sn(0,0,-2)],[2,3,Sn(0,0,2)],[0,2,Sn(-2,0,0)],[1,3,Sn(2,0,0)]])r.has(o)!==r.has(l)&&i.balken(c.clone().setY(a),Sn(0,s?1.5+a:a,0),.14,.17,n)}function cM(i,e,t,n,s){for(let r of zf(n)){let a=[(r.x0+r.x1)/2,0,(r.z0+r.z1)/2],o=r.y1-r.y0>2;if(r.art==="absatz"){i.stueck(t,[0,-Wt,0,Wt,Wt,Wt],0,[1,0,1],[a[0],1.5,a[2]]);for(let h of[-.93,.93])i.balken(Sn(a[0]+h,1.42,a[2]-1),Sn(a[0]+h,1.42,a[2]+1),.14,.2,s),i.balken(Sn(a[0]-1,1.42,a[2]+h),Sn(a[0]+1,1.42,a[2]+h),.14,.2,s);continue}let l=o?2:1,c=(h,u,f)=>{let d=Math.round(Math.cos(r.d*Math.PI/2)),g=Math.round(Math.sin(r.d*Math.PI/2));return Sn(a[0]+h*d+f*g,u,a[2]+f*d-h*g)};i.stueck(e,[-Wt,-Wt,o?-Wt:0,0,Wt,Wt],r.d,[-1,0,o?0:1],[a[0],r.y0,a[2]]),i.balken(c(.93,r.y0-.06,l),c(.93,r.y1-.06,-l),.14,.18,s)}}var bd=new Map;function Hm(i,e){let t=i*1e3+e;if(bd.has(t))return bd.get(t);let n=zt[i],s=Pn[n.name],r=new Md,a=gd(Pn["s_wand_"+n.stoff],-1.98,.4,-.1,-1.85,2.6,.1);n.bau==="wand"?oM(r,Pn["s_wand_"+n.stoff],e,a):n.bau==="rampe"?cM(r,s,Pn["s_boden_"+n.stoff],e,a):lM(r,s,e,a,n.bau==="dach");let o=vd(s,r.P,r.N,r.C,r.S,r.I);return bd.set(t,o),o}var gi=1024,Dn=i=>{let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]},en={wiese:Dn("#5da23a"),wiese2:Dn("#82b843"),wald:Dn("#4c7d38"),sand:Dn("#e2c487"),nass:Dn("#c9b07a"),fels:Dn("#99928a"),schnee:Dn("#eef4fa"),erde:Dn("#8f6b42"),acker:Dn("#d8b045"),acker2:Dn("#a6843a"),beton:Dn("#8d8a84"),asphalt:Dn("#605f70"),rand:Dn("#c9bcb2"),pflaster:Dn("#b9a8a2"),grund:Dn("#4f8f84")},wn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function hM(i){let e=i.g,t=new Uint8Array(gi*gi*4),n=$i(i.saat+11),s=$i(i.saat+12),r=[0,0,0],a=(o,l)=>{r[0]+=(o[0]-r[0])*l,r[1]+=(o[1]-r[1])*l,r[2]+=(o[2]-r[2])*l};for(let o=0;o<gi;o++)for(let l=0;l<gi;l++){let c=l+.5-tt,h=o+.5-tt,u=e.roh(c,h),f=(o*gi+l)*4,d=n(c/42,h/42,3),g=s(c/7,h/7,2);r[0]=en.wiese[0],r[1]=en.wiese[1],r[2]=en.wiese[2],a(en.wiese2,wn(.42,.62,d));let _=0;for(let p of i.orte){let y=Math.hypot(c-p.x,h-p.z)+(g-.5)*16;if(y>p.r*1.25)continue;let v=1-wn(p.r*.82,p.r*1.12,y);p.grund==="wald"?a(en.wald,v):p.grund==="sand"?a(en.sand,v):p.grund==="arena"?a(en.pflaster,(1-wn(p.r*.86,p.r*.96,y))*.35):p.grund==="beton"?(a(g>.55?en.beton:en.erde,v*.82),_=Math.max(_,v*(g>.55?.8:.5))):p.grund==="stadt"?(a(en.pflaster,wn(.4,.6,v)*wn(.47,.52,g)),_=Math.max(_,wn(.4,.6,v)*.95*wn(.47,.52,g))):p.grund==="acker"&&c>p.x-9&&c<p.x+37&&h>p.z+5&&h<p.z+51&&(a(Math.floor(c)%3?en.acker:en.acker2,.92),_=.55)}u>24&&a(en.fels,wn(24,38,u+g*8)*.8),u>40&&a(en.schnee,wn(44,52,u+(d-.5)*16)),a(en.sand,1-wn(1.5,3,u+(g-.5)*1.6)),a(en.nass,1-wn(.1,.9,u)),a(en.grund,1-wn(-4,-.4,u)),u<2.4&&(_=Math.max(_,.45));let m=.9+g*.2;t[f]=Math.min(255,r[0]*m),t[f+1]=Math.min(255,r[1]*m),t[f+2]=Math.min(255,r[2]*m),t[f+3]=_*255}for(let o of i.strassen)for(let l=0;l<o.length-1;l++){let[c,h]=o[l],[u,f]=o[l+1],d=u-c,g=f-h,_=d*d+g*g,m=Math.hypot(c,h)<110&&Math.hypot(u,f)<110;for(let p=Math.max(0,Math.floor(Math.min(h,f)-6+tt));p<Math.min(gi,Math.max(h,f)+6+tt);p++)for(let y=Math.max(0,Math.floor(Math.min(c,u)-6+tt));y<Math.min(gi,Math.max(c,u)+6+tt);y++){let v=y+.5-tt,x=p+.5-tt,b=Math.min(1,Math.max(0,((v-c)*d+(x-h)*g)/_)),M=Math.hypot(v-c-d*b,x-h-g*b),T=(p*gi+y)*4;if(e.roh(v,x)<.6)continue;let R=1-wn(2.6,3.4,M),S=1-wn(4,4.8,M),w=m?en.asphalt:en.erde,z=m?en.rand:null;if(z&&t[T]!==w[0])for(let D=0;D<3;D++)t[T+D]+=(z[D]-t[T+D])*S*(t[T+3]>250?0:1);for(let D=0;D<3;D++)t[T+D]+=(w[D]-t[T+D])*R;t[T+3]=Math.max(t[T+3],(R||(m?S*.9:S*.45))*255)}}return t}var Vm="uniform sampler2D uHoehe;",Gm=`
float hoehe(vec2 p){vec2 u=clamp((p+${tt.toFixed(1)})/${ni.toFixed(1)},vec2(0.0),vec2(${(vt-1.001).toFixed(3)}));ivec2 i=ivec2(u);vec2 f=u-vec2(i);
float a=texelFetch(uHoehe,i,0).r,b=texelFetch(uHoehe,i+ivec2(1,0),0).r,c=texelFetch(uHoehe,i+ivec2(0,1),0).r,d=texelFetch(uHoehe,i+ivec2(1,1),0).r;
return f.x+f.y<=1.0?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.0-f.x)+(b-d)*(1.0-f.y);}`,qo=new ce,Wm=[[1,1,1],[1.05,.7,.55],[.55,.82,1.08],[1.08,.86,.46],[.62,.95,.78],[1.06,.74,.8],[.8,.74,1.06]],$m=[[1,1,1],[1.16,1,.86],[.86,.8,.9],[1.2,.86,.74]],Xm=[[1,1,1],[1.12,.9,.7],[.8,.95,1.05]],Mh=class{constructor(e,t,n){this.szene=e,this.welt=t,this.himmel=n,this.gruppe=new ht,e.add(this.gruppe),this.teile=new Map,this.sicht=260,this.nah=1,this.karte=hM(t),this.farbtex=new Rn(this.karte,gi,gi),Object.assign(this.farbtex,{colorSpace:Xt,magFilter:qt,minFilter:Cn,generateMipmaps:!0,anisotropy:16,needsUpdate:!0}),this.hoehentex=new Rn(t.g.h,vt,vt,pa,yn),this.hoehentex.needsUpdate=!0,this.gelaende(),this.wasser(),this.batch(),e.userData.sonne=n.richtung,this.sturmwand(),this.ferne()}gelaende(){let e=this.welt.g,t=32,n=new cn({roughness:.95,metalness:0});n.envMapIntensity=.5,n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uDetail:Yt.uDetail,uFarbe:{value:this.farbtex}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vNw=normal;`),s.uniforms.uZeit=Yt.uZeit,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          precision highp sampler2DArray;uniform sampler2DArray uDetail;uniform sampler2D uFarbe;uniform float uZeit;varying vec3 vW;varying vec3 vNw;vec4 dT;
          ${Aa}
          vec4 zwei(vec2 u,float l){float k=texture(uDetail,vec3(u*0.083,8.0)).b;vec4 a=texture(uDetail,vec3(u,l)),b=texture(uDetail,vec3(mat2(0.8,-0.6,0.6,0.8)*u*0.73+0.37,l));return mix(a,b,smoothstep(0.62,0.76,k+(b.b-a.b)*0.5));}`).replace("#include <map_fragment>",`
          vec2 wv=(vec2(fbm(vW.xz*0.55),fbm(vW.zx*0.55+9.0))-0.47)*3.4+(vec2(rau(vW.xz*3.1),rau(vW.zx*3.1+4.0))-0.5)*0.5;
          vec4 kf=texture2D(uFarbe,(vW.xz+wv+${tt.toFixed(1)})/${(tt*2).toFixed(1)});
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
          if(vW.y<0.1){float ka=texture(uDetail,vec3(vW.xz*0.16+uZeit*0.018,17.0)).b*texture(uDetail,vec3(vW.zx*0.13-uZeit*0.014,17.0)).b;diffuseColor.rgb+=diffuseColor.rgb*ka*3.4*exp(vW.y*0.16);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(mix(dT.a,fe.a,felsig)+0.03,0.4,1.0),0.3,nass*step(0.0,vW.y));").replace("#include <normal_fragment_maps>","vec2 bn=dT.rg*2.0-1.0,fn=fe.rg*2.0-1.0;vec3 fw=abs(vNw.x)>abs(vNw.z)?vec3(0.0,fn.y,fn.x):vec3(fn.x,fn.y,0.0);normal=normalize(normal+mat3(viewMatrix)*mix(vec3(bn.x,0.0,bn.y)*0.95,fw*1.25,felsig));").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(1.0,0.55+0.65*dT.b,1.0-fern);")},this.bodenmat=n;for(let s=0;s<(vt-1)/t;s++)for(let r=0;r<(vt-1)/t;r++){let a=t+1,o=new Float32Array(a*a*3),l=new Float32Array(a*a*3),c=[],h=-99;for(let d=0;d<a;d++)for(let g=0;g<a;g++){let _=r*t+g,m=s*t+d,p=(d*a+g)*3,y=_*ni-tt,v=m*ni-tt;o[p]=y,o[p+1]=e.h[m*vt+_],o[p+2]=v,h=Math.max(h,o[p+1]);let x=e.h[m*vt+Math.max(0,_-1)],b=e.h[m*vt+Math.min(vt-1,_+1)],M=e.h[Math.max(0,m-1)*vt+_],T=e.h[Math.min(vt-1,m+1)*vt+_],R=Math.hypot(x-b,8,M-T);l[p]=(x-b)/R,l[p+1]=8/R,l[p+2]=(M-T)/R}if(h<-7)continue;for(let d=0;d<t;d++)for(let g=0;g<t;g++){let _=(r*t+g)*ni-tt+2,m=(s*t+d)*ni-tt+2;if(this.welt.art!=="arena"&&_>Gt.x0&&_<Gt.x1&&m>Gt.z0&&m<Gt.z1)continue;let p=d*a+g;c.push(p,p+a,p+1,p+1,p+a,p+a+1)}let u=new at;u.setAttribute("position",new mt(o,3)),u.setAttribute("normal",new mt(l,3)),u.setIndex(c);let f=new ve(u,n);f.receiveShadow=!0,this.gruppe.add(f)}}wasser(){let e=this.himmel.uni;this.spiegel={m:new Ae,k:new It,z:null,an:{value:0},t:{value:null}},this.wasserUni={...zn.clone(fe.fog),...e,uZeit:Yt.uZeit,uHoehe:{value:this.hoehentex},uDetail:Yt.uDetail,uSpan:this.spiegel.an,uSpt:this.spiegel.t,uSpm:{value:this.spiegel.m}};let t=new st({transparent:!0,fog:!0,uniforms:this.wasserUni,depthWrite:!1,vertexShader:`varying vec3 vW;varying vec4 vS;uniform float uZeit;uniform mat4 uSpm;
        #include <common>
        #include <fog_pars_vertex>
        void main(){vec3 p=position;p.xz+=floor(cameraPosition.xz/8.0)*8.0;p.y=sin(p.x*0.09+uZeit*0.9)*0.09+cos(p.z*0.11+uZeit*0.7)*0.09+sin((p.x+p.z)*0.23+uZeit*1.3)*0.04-0.1;vW=p;vS=uSpm*vec4(p,1.0);vec4 mvPosition=viewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
        }`,fragmentShader:`precision highp sampler2DArray;varying vec3 vW;varying vec4 vS;uniform float uZeit,uSpan;uniform sampler2DArray uDetail;uniform sampler2D uSpt;${Vm}
        #include <common>
        #include <fog_pars_fragment>
        ${Gm}${Aa}${Of}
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
        }`}),n=this.wassernetz=new ve(new Vn(4400,4400,200,200).rotateX(-Math.PI/2),t);n.renderOrder=3,n.frustumCulled=!1,n.onBeforeRender=(s,r,a)=>this.spiegeln(s,r,a),this.gruppe.add(n)}spiegeln(e,t,n){let s=this.spiegel,r=Ye().spiegel&&n.position.y>.4&&n.position.y<70&&n.isPerspectiveCamera;if(s.an.value=r?1:0,!r||s.innen)return;let a=e.getDrawingBufferSize(uM),o=Math.round(a.x*.6),l=Math.round(a.y*.6);(!s.z||s.z.width!==o||s.z.height!==l)&&(s.z?.dispose(),s.z=new lt(o,l,{type:Vt,samples:2}),s.t.value=s.z.texture);let c=s.k,h=n.position;c.position.set(h.x,-h.y,h.z),n.getWorldDirection(Yo),c.up.set(0,1,0),c.lookAt(h.x+Yo.x,-h.y-Yo.y,h.z+Yo.z),c.projectionMatrix.copy(n.projectionMatrix),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),s.m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse),Zo.setFromNormalAndCoplanarPoint(Yo.set(0,1,0),qm.set(0,.02,0)).applyMatrix4(c.matrixWorldInverse);let u=c.projectionMatrix.elements,f=fM.set(Zo.normal.x,Zo.normal.y,Zo.normal.z,Zo.constant);Ym.set((Math.sign(f.x)+u[8])/u[0],(Math.sign(f.y)+u[9])/u[5],-1,(1+u[10])/u[14]),f.multiplyScalar(2/f.dot(Ym)),u[2]=f.x,u[6]=f.y,u[10]=f.z+1,u[14]=f.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert();let d=[this.wassernetz,this.himmel.kuppel,this.wand,...this.graeser||[]].map(y=>[y,y.visible]),g=e.getRenderTarget(),_=e.shadowMap.autoUpdate,m=t.background;for(let[y]of d)y.visible=!1;s.innen=!0,e.shadowMap.autoUpdate=!1,e.getClearColor(Zm);let p=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(s.z),e.clear(),e.render(t,c),e.setClearColor(Zm,p),e.setRenderTarget(g),e.shadowMap.autoUpdate=_,t.background=m,s.innen=!1;for(let[y,v]of d)y.visible=v}ferne(){let e=$i(77),t=440,n=30,s=(u,f,d)=>1-Math.abs(2*e(u,f,d)-1),r=[],a=[],o=[],l=new ce,c=[new ce("#3f7a45"),new ce("#7d776f"),new ce("#f4f8ff")];for(let u=0;u<=n;u++)for(let f=0;f<=t;f++){let d=f/t*Math.PI*2,g=Math.cos(d),_=Math.sin(d),m=1150+u*30,p=[g*5+20,_*5+20],y=Math.max(0,e(p[0]*.7,p[1]*.7,2)-.4)*3.2,v=Math.sin(u/n*Math.PI),x=s(g*m/230+40,_*m/230+40,3),b=s(g*m/62+90,_*m/62+90,3),M=-14+y*v*(45+210*x*x*(.45+.75*b)*e(g*m/420+9,_*m/420+9,2)*1.5);if(r.push(g*m,M,_*m),l.copy(c[0]).lerp(c[1],wn(24,80,M+b*40-10)).lerp(c[2],wn(105,135,M+b*50-20)),a.push(l.r,l.g,l.b),f<t&&u<n){let T=u*(t+1)+f;o.push(T,T+1,T+t+1,T+1,T+t+2,T+t+1)}}let h=new at;h.setAttribute("position",new Je(r,3)),h.setAttribute("color",new Je(a,3)),h.setIndex(o),h.computeVertexNormals(),this.gruppe.add(new ve(h,new ca({vertexColors:!0,side:Pt,fog:!1,color:10135744,emissive:new ce(this.himmel.w?.horizont||"#a8cdf0").multiplyScalar(.34)})))}batch(){let e=zt.map(a=>a.name),t=[],n=0,s=0;for(let a of e)for(let o of["","__f"]){let l=Pn[a+o];l&&(n+=l.attributes.position.count,s+=l.index.count,t.push([a+o,l]))}this.mat=Ri({wind:.028});let r=this.b=new oo(12e3,n+6e4,s+12e4,this.mat);r.castShadow=r.receiveShadow=!0,r.sortObjects=!1,r.frustumCulled=!1,this.geo={};for(let[a,o]of t)this.geo[a]=r.addGeometry(o);this.art=zt.map(a=>{let o=Pn[a.name];o.computeBoundingSphere();let l=o.boundingSphere.radius,c=/^(wand|fenster|tuer|giebel|dach|boden|schaufenster|tor_blech|s_|treppe|bruestung)/.test(a.name);return{r:l,nah:this.geo[a.name],fern:this.geo[a.name+"__f"]??this.geo[a.name],ab:c?30:9+l*7,weg:c||l>3.4?9999:a.zier?45:26+l*62}}),this.sonder=new Map,this.gruppe.add(r);for(let a of this.welt.teile)this.hinein(a)}sonderart(e){let t=e.t*1e3+e.v;if(!this.sonder.has(t)){let n=Hm(e.t,e.v),s=this.b,r=n.attributes.position.count,a=n.index.count;(s.unusedVertexCount<r||s.unusedIndexCount<a)&&s.setGeometrySize(s._maxVertexCount+r+2e5,s._maxIndexCount+a+4e5);let o=s.addGeometry(n);this.sonder.set(t,{...this.art[e.t],nah:o,fern:o})}return this.sonder.get(t)}hinein(e){let t=e.v?this.sonderart(e):this.art[e.t];if(!t||t.nah===void 0)return;let n=this.b.addInstance(t.nah);if(Cr.makeRotationY(e.d*Math.PI/2),zt[e.t].natur){let r=Os(e.id*7+1),a=r.von(.85,1.2);Cr.makeRotationY(r()*6.28),Cr.scale(qm.setScalar(a))}Cr.setPosition(e.x,e.y,e.z),this.b.setMatrixAt(n,Cr);let s=zt[e.t].name;qo.setRGB(1,1,1),e.ton!==void 0&&(/putz|schaufenster/.test(s)?qo.setRGB(...Wm[e.ton%Wm.length]):s.includes("ziegel")?qo.setRGB(...$m[e.ton%$m.length]):s.startsWith("dach")&&qo.setRGB(...Xm[e.ton%Xm.length])),this.b.setColorAt(n,qo),this.teile.set(e.id,{i:n,t:e,a:t,s:0,wackel:0}),Xi.windfluegel===e.t&&(this.fluegel={i:n,t:e})}hinaus(e){let t=this.teile.get(e);return t?(this.b.deleteInstance(t.i),this.teile.delete(e),t.t):null}sortieren(e){let t=e.x,n=e.y,s=e.z,r=this.nah,a=this.sicht;for(let o of this.teile.values()){let l=o.t,c=o.a,h=Math.max(Math.abs(l.x-t),Math.abs(l.z-s),Math.abs(l.y-n)),u=h>Math.min(a,c.weg*r)?2:h>c.ab*r?1:0;u!==o.s&&(o.s===2&&this.b.setVisibleAt(o.i,!0),u===2?this.b.setVisibleAt(o.i,!1):this.b.setGeometryIdAt(o.i,u?c.fern:c.nah),o.s=u)}}gras(e){for(let s of this.graeser||[])s.removeFromParent(),s.geometry.dispose(),s.material.dispose();if(this.graeser=[],!e)return;let t=e>6e4?30:e>2e4?24:18,n=e>6e4?95:e>2e4?62:40;this.halme(Math.round(e*.55),t,0,1),this.halme(Math.round(e*.55),n,t*.7,e>6e4?2.1:2.4),this.halme(Math.round(e*.02),t*1.5,0,1,!0)}halme(e,t,n,s,r=!1){let a=new dr,o=[],l=[],c=[],h=[],u=Os(r?9:5),f=r?1:n?6:7,d=n?[[0,1],[.6,.7],[1,0]]:[[0,1],[.3,.95],[.6,.72],[.84,.4],[1,0]];for(let y=0;y<f;y++){let v=u()*6.28,x=r?0:u()*.2,b=Math.cos(v)*x,M=Math.sin(v)*x,T=u()*6.28,R=r?.007:.012+u()*.011,S=r?.42:.2+u()*.24,w=Math.cos(v+u())*.17,z=Math.sin(v+u())*.17,D=o.length/3,N=0;for(let[I,F]of d)for(let B of F?[-1,1]:[0])o.push(b+Math.cos(T)*R*B*F+w*I*I,S*I*(1-I*.12),M+Math.sin(T)*R*B*F+z*I*I),l.push(I),c.push(Math.cos(T)*B*.5,Math.sin(T)*B*.5,0),N++;for(let I=0;I<N-3;I+=2)h.push(D+I,D+I+1,D+I+2,D+I+2,D+I+1,D+I+3);if(h.push(D+N-3,D+N-2,D+N-1),r)for(let I=0;I<6;I++){let F=I/6*6.283,B=o.length/3,J=w,W=S*.88,j=z;for(let[ae,he,te,Pe]of[[.004,0,.006,2],[.045,-.42,.014,1],[.062,0,.004,1],[.045,.42,.014,1]])o.push(J+Math.cos(F+he)*ae,W+te,j+Math.sin(F+he)*ae),l.push(1),c.push(0,0,Pe);h.push(B,B+1,B+2,B,B+2,B+3)}}let g=new Float32Array(e*3);for(let y=0;y<g.length;y++)g[y]=u();a.setAttribute("position",new Je(o,3)),a.setAttribute("k",new Je(l,1)),a.setAttribute("na",new Je(c,3)),a.setAttribute("wo",new Hn(g,3)),a.setIndex(h),a.instanceCount=e,this.grasUni||={uOrt:{value:new P},uHoehe:{value:this.hoehentex},uFarbe:{value:this.farbtex}};let _=new ca({side:Pt}),m={uRing:{value:new P(t,n,s)}};_.onBeforeCompile=y=>{Object.assign(y.uniforms,this.grasUni,m,{uZeit:Yt.uZeit,uSonneW:{value:this.himmel.richtung}}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute float k;attribute vec3 wo,na;uniform vec3 uOrt,uRing;uniform float uZeit;uniform sampler2D uFarbe;${Vm}varying vec4 vG;varying vec3 vP;${Gm}${Aa}`).replace("#include <beginnormal_vertex>","float w=wo.z*6.28,c=cos(w),s=sin(w);mat2 dr=mat2(c,-s,s,c);vec3 objectNormal=normalize(vec3(dr*na.xy*0.9,1.0).xzy);").replace("#include <begin_vertex>",`float W=uRing.x;vec2 q=mod(wo.xy*W*2.0-uOrt.xz,vec2(W*2.0))-W+uOrt.xz;vec4 f=texture2D(uFarbe,(q+${tt.toFixed(1)})/${(tt*2).toFixed(1)});float e=distance(q,uOrt.xz);
          float bu=rau(q*0.13),gut=step(f.a,0.3)*smoothstep(1.02,1.35,f.g/max(f.r,0.02))*(1.0-smoothstep(0.7,1.0,e/W))*smoothstep(uRing.y*0.55,uRing.y+0.01,e+0.01);${this.welt.art==="arena"?"":`if(q.x>${(Gt.x0-1).toFixed(1)}&&q.x<${(Gt.x1+1).toFixed(1)}&&q.y>${(Gt.z0-1).toFixed(1)}&&q.y<${(Gt.z1+1).toFixed(1)})gut=0.0;`}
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
#endif`)},_.customProgramCacheKey=()=>`halm-${r}-${this.welt.art}`;let p=new ve(a,_);p.frustumCulled=!1,p.receiveShadow=!0,this.graeser.push(p),this.gruppe.add(p)}sturmwand(){this.sturmUni={uZeit:Yt.uZeit,uNah:{value:0}},this.wand=new ve(new fi(1,1,1,128,1,!0),new st({transparent:!0,side:Pt,depthWrite:!1,uniforms:this.sturmUni,vertexShader:"varying vec3 vW;varying float vH;void main(){vec4 p=modelMatrix*vec4(position,1.0);vW=p.xyz;vH=position.y+0.5;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 vW;varying float vH;uniform float uZeit;${Aa}
        void main(){float w=atan(vW.z,vW.x)*60.0;float a=fbm(vec2(w*0.16+vW.x*0.02,vW.y*0.03-uZeit*0.35)),b=fbm(vec2(w*0.4-uZeit*0.2,vW.y*0.09+uZeit*0.15));
        float bl=smoothstep(0.985,1.0,rau(vec2(floor(uZeit*7.0),floor(w*0.12))))*smoothstep(0.03,0.0,abs(fract(w*0.12+b*0.6)-0.5));
        vec3 c=mix(vec3(0.22,0.10,0.58),vec3(0.52,0.36,1.0),a)+vec3(0.65,0.8,1.0)*(smoothstep(0.62,0.75,b)*0.35+bl*2.0);
        float al=(0.20+a*0.40)*(1.0-smoothstep(0.08,0.62,vH))*smoothstep(0.0,60.0,distance(vW,cameraPosition)+22.0)+bl*0.6;gl_FragColor=vec4(c,al);
        #include <colorspace_fragment>
        }`})),this.wand.renderOrder=6,this.wand.frustumCulled=!1,this.wand.visible=!1,this.gruppe.add(this.wand)}sturm(e,t,n){this.wand.visible=n>.05&&n<455,this.wand.position.set(e,90,t),this.wand.scale.set(Math.max(.1,n),220,Math.max(.1,n))}bild(e,t,n){if(this.uhr=(this.uhr||0)-n,this.uhr<=0&&(this.uhr=.2,this.sortieren(e.position)),this.grasUni&&this.grasUni.uOrt.value.copy(t),this.fluegel&&this.teile.has(this.fluegel.t.id)){let{i:s,t:r}=this.fluegel;Cr.makeRotationZ(Yt.uZeit.value*.7).setPosition(r.x,r.y,r.z),this.b.setMatrixAt(s,Cr)}}kartenbild(e=512){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),s=n.createImageData(e,e),r=gi/e,a=this.welt.g;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=(l*e+c)*4,u=(Math.floor(l*r)*gi+Math.floor(c*r))*4,f=c*r-tt,d=l*r-tt,g=a.roh(f,d),_=.95+Math.max(-.35,Math.min(.35,(a.roh(f+4,d+4)-a.roh(f-4,d-4))*-.06));if(g<0){let m=Math.min(1,-g/7);s.data[h]=70-40*m,s.data[h+1]=170-75*m,s.data[h+2]=200-50*m}else for(let m=0;m<3;m++)s.data[h+m]=this.karte[u+m]*_;s.data[h+3]=255}n.putImageData(s,0,0);let o=e/(tt*2);for(let l of this.welt.teile){let c=zt[l.t].name;c.startsWith("dach_")||c.startsWith("boden_")&&l.y>3&&l.y<7?(n.fillStyle=c==="dach_rot"?"#c0503c":c==="dach_blau"?"#4a78a8":c==="dach_blech"?"#8a949c":"#b8b2a8",n.fillRect((l.x-2+tt)*o,(l.z-2+tt)*o,4*o+.4,4*o+.4)):c.startsWith("baum_")&&(n.fillStyle="rgba(40,84,36,.55)",n.beginPath(),n.arc((l.x+tt)*o,(l.z+tt)*o,2.2*o,0,7),n.fill())}return t}entfernen(){this.gruppe.removeFromParent(),this.gruppe.traverse(e=>{e.geometry&&e!==this.b&&e.geometry.dispose()}),this.b.dispose(),this.farbtex.dispose(),this.hoehentex.dispose(),this.bodenmat.dispose(),this.spiegel.z?.dispose()}},Cr=new Ae,qm=new P,uM=new be,Yo=new P,Ym=new $e,Zo=new hi,fM=new $e,Zm=new ce;var{sin:_e,cos:vi,PI:rn,abs:zi,max:xi,min:En}=Math;var Jo=40,Ko=.095,Sd={normal:{arm:1,wiegen:1,lehnen:1,feder:1,breit:0,kopf:0,tief:0},felix:{arm:.72,wiegen:1.55,lehnen:.7,feder:1.45,breit:.012,kopf:.09,tief:.012},schwer:{arm:.8,wiegen:1.7,lehnen:.8,feder:.8,breit:.03,kopf:0,tief:.02},steif:{arm:.55,wiegen:.35,lehnen:.4,feder:.6,breit:0,kopf:0,tief:0}},dM={ritter:"schwer",goldritter:"schwer",sonnenklinge:"schwer",rostbart:"schwer",knochenwacht:"steif",eisenregent:"schwer",lavakrieger:"schwer",eiskrieger:"schwer",sturmjarl:"schwer",roboter:"steif",astronaut:"schwer",astronaut_jj:"schwer",knochenmann:"steif"},Jm=i=>Sd[i?.startsWith("felix")?"felix":dM[i]||"normal"];function Ca(i,e=0,t=Sd.normal){i.fill(0);let n=_e(e*1.7),s=_e(e*.83);return i[1]=-.012+n*.005-t.tief,i[0]=s*.012*t.wiegen,i[4]=.05,i[5]=s*.02*t.wiegen,i[6]=.02+n*.012,i[7]=-.04,i[8]=-s*.015*t.wiegen,i[9]=.02-n*.01,i[10]=_e(e*.41)*.18,i[11]=t.kopf*s,i[12]=-.27,i[13]=-.235+n*.004,i[14]=.05,i[15]=.27,i[16]=-.235+n*.004,i[17]=.06,i[18]=-.35,i[19]=-.2,i[20]=-1,i[21]=.35,i[22]=-.2,i[23]=-1,i[24]=.115+t.breit,i[25]=Ko,i[26]=.01,i[28]=.16,i[29]=-.115-t.breit,i[30]=Ko,i[31]=-.03,i[33]=-.22,i[34]=1.15,i}function Km(i,e,t,n,s,r,a,o,l,c){let h=.92+s*.27,u=En(.92,s/h*n),f,d=0,g;if(t<n){let _=t/n;f=.5-_,g=_<.18?-.32*(1-_/.18)*(.4+o*.3):_>.62?(_-.62)/.38*(.62+o*.3):0,d=xi(0,g)*.115}else{let _=(t-n)/(1-n);f=-.5+_*_*(3-2*_),d=_e(rn*Math.pow(_,.72))*(.085+o*.24)*c+(1-_)*.07,g=_<.55?(.62+o*.75)*vi(_*2.4):-.32*((_-.55)/.45)*(.4+o*.3)}i[e]=l+r*f*u,i[e+1]=Ko+d,i[e+2]=a*f*u+(o>.5?.03:0),i[e+3]=g*(a<-.3?-.6:1),i[e+4]=r*.35*(a<0?-1:1)+(l>0?.08:-.08)}function Qm(i,e,t,n,s,r=Sd.normal,a=!1){let o=Math.hypot(t,n);if(Ca(i,s,r),a&&pM(i,s),o<.25)return i;let l=En(1,xi(0,(o-2.2)/4.2))*(a?.25:1),c=t/o,h=n/o,u=.6-l*.24,f=e*2*rn,d=(.085-l*.03+r.breit)*(1+zi(c)*.5)+(a?.05:0);Km(i,24,e%1,u,o,c,h,l,d,a?.6:1),Km(i,29,(e+.5)%1,u,o,c,h,l,-d,a?.6:1);let g=a?-.27:0;i[1]=g-.035-l*.055-r.tief+(l>.35?vi(f*2-1.1):-vi(f*2+.5))*(.014+l*.034)*r.feder,i[0]=_e(f+.6)*.028*r.wiegen*(1-l*.5),i[2]=a?-.04:0;let _=Math.atan2(c*(h<-.1?-1:1),zi(h)+.35)*.62;i[3]=l*.12*h*r.lehnen+(a?.25:0),i[4]=_+vi(f)*(.09+l*.11)*h,i[5]=_e(f+.4)*.05*r.wiegen,i[6]=(.05+l*.24*r.lehnen)*h+(a?.45:0),i[7]=-vi(f)*(.1+l*.16)*r.wiegen*h+_*.25,i[8]=-_e(f+.4)*.035*r.wiegen-c*l*.1,i[9]=.02-(a?.1:0)+vi(f*2)*r.kopf*.4,i[10]=0,i[11]=_e(f)*r.kopf*.6;let m=vi(f)*(.17+l*.17)*r.arm*h,p=.02+l*.235;return i[12]=-.255+l*.03+xi(0,m)*l*.24,i[13]=-.235+p*.75+xi(0,m)*(.12+l*.55),i[14]=.05+m+l*.06,i[15]=.255-l*.03-xi(0,-m)*l*.24,i[16]=-.235+p*.75+xi(0,-m)*(.12+l*.55),i[17]=.05-m+l*.06,i[19]=i[22]=-.45,i}var eg=i=>i<.25?0:.92+i*.27;function pM(i,e){i[1]=-.36,i[2]=-.06,i[3]=.25,i[6]=.42+_e(e*1.7)*.012,i[9]=-.05,i[24]=.15,i[26]=.2,i[28]=.25,i[29]=-.15,i[31]=-.24,i[32]=.75,i[30]=.155,i[33]=-.1}function tg(i,e,t,n,s,r=0,a=0){let o=e!=="pistole",l=e==="raketenwerfer",c=t?o?-.62:-.2:o?-.5:-.25;if(i[7]=i[7]*.3+c,i[6]=i[6]*.55-n*.42,i[8]*=.4,i[9]=-n*.85,i[10]=t?-.05:0,i[11]=t&&o?-.14:0,i[35]=0,i[36]=0,i[37]=1,t?(i[34]=-n,l?(i[12]=-.13,i[13]=.27,i[14]=.14):o?(i[12]=.035,i[13]=.235,i[14]=.25):(i[12]=.09,i[13]=.25,i[14]=.42)):(i[34]=-n*.9+(o?.32:.2),i[35]=o?.42:.1,l?(i[12]=-.15,i[13]=.22,i[14]=.14):o?(i[12]=-.13,i[13]=.03,i[14]=.24):(i[12]=-.02,i[13]=.1,i[14]=.36)),i[14]-=r*.09,i[13]+=r*.018,i[34]-=r*.14,i[18]=-.55,i[19]=-.9,i[20]=-.25,i[21]=.45,i[22]=-1,i[23]=-.05,a){let h=_e(a*rn),u=_e(a*rn*4);i[34]-=.4*h,i[36]+=.35*h,i[37]=1-h,i[15]=.03+.05*u,i[16]=-.03-.13*h*xi(0,-u),i[17]=.28,i[9]+=.25*h}return i}function ng(i,e,t){if(i[37]=0,t>=1||t<0)return i[12]=-.24,i[13]=-.12,i[14]=.16,i[34]=.9,i[35]=.15,i[36]=.25,i[18]=-.6,i[19]=-.7,i[20]=-.9,i;let n=t<.32?t/.32:1-En(1,(t-.32)/.2),s=n*n*(3-2*n),r=t>.52?En(1,(t-.52)/.48):0,a=r*r*(3-2*r),o=(l,c,h)=>t<.52?c+(l-c)*s:c+(h-c)*a;return i[12]=o(-.2,.04,-.24),i[13]=o(.5,-.04,-.12)-e*-.12,i[14]=o(-.02,.46,.16),i[34]=o(-.75,1.75,.9)-e*.5,i[35]=o(-.2,.45,.15),i[36]=o(-.2,.25,.25),i[6]+=o(-.14,.34,0)-e*.35,i[7]+=o(-.55,.5,0),i[9]=-e*.8,i[15]=o(.1,.2,.27),i[16]=o(.28,-.05,-.2),i[17]=o(.2,.2,.08),i[18]=-1,i[19]=-.3,i[20]=-.6,i}function ig(i,e){let t=En(1,e*5,(1-e)*5+.2);return i[12]=-.13*(1-t)+-.03*t,i[13]=-.05+.3*t,i[14]=.2+.06*t,i[34]=.2-1.2*t,i[9]=-.32*t,i[15]=.16,i[16]=-.02,i[17]=.24,i[18]=-.9,i[19]=-.6,i[20]=0,i}function sg(i,e,t){let n=xi(-1,En(1,e/6));return i[1]=.02,i[3]=.08,i[6]=.12-n*.1,i[9]=n<0?.18:-.08,i[24]=.11,i[25]=.3+n*.1,i[26]=.16,i[27]=.4,i[29]=-.11,i[30]=.22-n*.08,i[31]=-.2,i[32]=.85,i[12]=-.38,i[13]=.02-n*.1,i[14]=.12,i[15]=.38,i[16]=.02-n*.1,i[17]=.12,i}function rg(i,e){i[39]=1.25,i[6]=-.28,i[9]=-.5,i[1]=0;let t=_e(e*9)*.02;return i[12]=-.5,i[13]=.24+t,i[14]=.05,i[15]=.5,i[16]=.24-t,i[17]=.05,i[18]=-.2,i[19]=-1,i[20]=-.4,i[21]=.2,i[22]=-1,i[23]=-.4,i[24]=.24,i[25]=.25+t,i[26]=-.34,i[27]=1,i[29]=-.24,i[30]=.25-t,i[31]=-.34,i[32]=1,i}function ag(i,e,t,n){i[39]=En(.4,n*.02),i[8]=t*.015,i[12]=-.24,i[13]=.72,i[14]=.03,i[15]=.24,i[16]=.72,i[17]=.03,i[18]=-1,i[19]=-.2,i[20]=.3,i[21]=1,i[22]=-.2,i[23]=.3;let s=_e(e*2.2)*.04;return i[1]=.02,i[24]=.1,i[25]=.15,i[26]=-.12+s,i[27]=.7,i[29]=-.1,i[30]=.12,i[31]=-.16-s,i[32]=.7,i[9]=.12,i}var jm={auto:[.32,.55,.3,.24],buggy:[.36,.55,.3,.24],sportwagen:[.3,.55,.3,.24],gelaende:[.36,.5,.3,.3],monstertruck:[.36,.5,.3,.3],quad:[.46,.1,.52,.3],dirtbike:[.5,.02,.5,.3],hover:[.3,.55,.32,.26]};function og(i,e,t,n,s){let[r,a,o,l]=jm[e]||jm.gelaende,c=e==="quad"||e==="dirtbike";i[1]=r-.96,i[2]=-.05,i[6]=c?.38:-.08,i[9]=c?-.25:.05,i[8]=n*(c?-.12:-.04);let h=c?.3:.13;if(i[24]=h,i[29]=-h,i[25]=i[30]=c?.06:.13,i[26]=i[31]=a+(c?.02:.05),i[27]=i[32]=c?0:-.5,t===0){let u=c?.3:.16;i[12]=-u,i[15]=u,i[13]=.03+(c?0:n*.1),i[16]=.03-(c?0:n*.1),i[14]=o+.1+(c?n*.1:0),i[17]=o+.1-(c?n*.1:0)}else i[12]=-.18,i[15]=.18,i[13]=i[16]=-.12,i[14]=i[17]=.3;return i[18]=-.9,i[19]=-.8,i[20]=-.2,i[21]=.9,i[22]=-.8,i[23]=-.2,i}function lg(i,e,t){let n=e*5;return i[39]=En(.9,t*.35),i[1]=-.05,i[9]=-En(.8,t*.3),i[12]=-.22+_e(n)*.1,i[13]=.2+vi(n)*.2,i[14]=.35+_e(n)*.2,i[15]=.22-_e(n+3)*.1,i[16]=.2+vi(n+rn)*.2,i[17]=.35+_e(n+rn)*.2,i[24]=.09,i[25]=.12,i[26]=_e(n*1.6)*.18,i[27]=.8,i[29]=-.09,i[30]=.12,i[31]=-_e(n*1.6)*.18,i[32]=.8,i}var mn=(i,e,t)=>{i[12]=e[0],i[13]=e[1],i[14]=e[2],i[15]=t[0],i[16]=t[1],i[17]=t[2]},si=(i,e,t)=>{i[24]=e[0],i[25]=Ko+e[1],i[26]=e[2],i[27]=e[3]||0,i[29]=t[0],i[30]=Ko+t[1],i[31]=t[2],i[32]=t[3]||0},rt=i=>xi(0,i),Ln=i=>{i[18]=-1,i[19]=-.5,i[20]=-.3,i[21]=1,i[22]=-.5,i[23]=-.3},jo={emote_winken(i,e){Ln(i);let t=_e(e*9);mn(i,[-.34+t*.09,.58,.1],[.27,-.23,.06]),i[8]=.06,i[11]=-.12,i[10]=0,i[0]=.02,i[5]=-.05},emote_jubel(i,e){Ln(i);let t=zi(_e(e*5.2));i[1]=-.06+t*.14,mn(i,[-.24,.52+t*.12,.06],[.24,.52+t*.12,.06]);let n=rt(t*.14-.05);si(i,[.13,n,0,n*6],[-.13,n,0,n*6]),i[9]=-.25,i[6]=-.06},emote_schritttanz(i,e){Ln(i);let t=e*4.1,n=_e(t),s=vi(t*2);i[0]=n*.09,i[1]=-.05-s*.03,i[4]=n*.35,i[5]=n*.09,i[7]=-n*.35,i[8]=-n*.1,mn(i,[-.28+n*.12,-.02+rt(n)*.25,.26],[.28+n*.12,-.02+rt(-n)*.25,.26]),si(i,[.12+n*.1,rt(n)*.1,.02,rt(n)*.3],[-.12+n*.1,rt(-n)*.1,.02,rt(-n)*.3]),i[11]=n*.12,i[10]=-n*.2},emote_wellentanz(i,e){Ln(i);let t=e*4.4;i[0]=_e(t/2)*.07,i[1]=-.05+_e(t)*.03,i[8]=_e(t/2)*.14,i[5]=-_e(t/2)*.1,i[4]=_e(t/2)*.2,mn(i,[-.5,.18+_e(t)*.17,.08],[.5,.18+_e(t+rn)*.17,.08]),i[19]=-1+_e(t+.8)*.9,i[22]=-1+_e(t+rn+.8)*.9,i[11]=_e(t/2)*.16,si(i,[.14,rt(_e(t/2))*.03,0,rt(_e(t/2))*.5],[-.14,rt(-_e(t/2))*.03,0,rt(-_e(t/2))*.5])},emote_roboter(i,e){let t=Math.floor(e*2.4),n=En(1,(e*2.4-t)*4),s=[[-.3,.14,.26,.3,-.2,.16,.5,-.3],[-.3,-.2,.16,.3,.14,.26,-.5,.3],[-.42,.2,.05,.42,.2,.05,0,.5],[-.2,.3,.3,.42,-.05,.05,.3,0]],r=s[(t+3)%4],a=s[t%4],o=r.map((l,c)=>l+(a[c]-l)*n);Ln(i),mn(i,o.slice(0,3),o.slice(3,6)),i[7]=o[6],i[10]=o[7],i[1]=-.03-t%2*.035*n,i[4]=o[6]*-.3,i[6]=.05},emote_drehsprung(i,e){let n=e%1.7/1.7,s=xi(0,En(1,(n-.25)/.45));Ln(i);let r=_e(s*rn)*.55;i[1]=n<.25?-_e(n/.25*rn)*.22:r,i[38]=s*s*(3-2*s)*rn*2;let a=s>0&&s<1?1:0;mn(i,[-.2-.15*(1-a),.02+.2*a,.18],[.2+.15*(1-a),.02+.2*a,.18]),si(i,[.1,r*1.02,a*.05,a*.6],[-.1,r*1.02+a*.1,-a*.1,a*.9]),n>.7&&(i[1]=-_e((n-.7)/.3*rn)*.12)},emote_lachen(i,e){Ln(i);let t=_e(e*17)*.02;i[6]=.3+_e(e*1.4)*.22+t,i[9]=-.1+_e(e*1.4)*-.35+t*2,i[1]=-.05+t*.4,mn(i,[-.06,-.16,.2],[.09,-.1,.2]),i[8]=_e(e*.7)*.06},emote_siegerpose(i,e){Ln(i);let t=En(1,e*2.4),n=_e(e*1.8)*.01;mn(i,[-.2,.05+.62*t+n,.06],[.23,-.17,.02]),i[21]=1,i[22]=0,i[23]=-.1,i[9]=-.24*t,i[6]=-.1*t,i[7]=.2*t,i[0]=.04,i[5]=-.06,si(i,[.2,0,.04],[-.17,0,-.03])},emote_luftgitarre(i,e){Ln(i);let t=_e(e*15),n=_e(e*5);mn(i,[-.12,-.12+t*.06,.24],[.42,.14+_e(e*2.3)*.05,.22]),i[1]=-.12+zi(n)*.04,i[6]=.12+n*.09,i[9]=.15+n*.22,i[7]=-.25,i[4]=-.15,si(i,[.24,rt(_e(e*2.5))*.06,.16,rt(_e(e*2.5))*-.4],[-.22,0,-.14,.2])},emote_schlagzeug(i,e){Ln(i);let t=zi(_e(e*8)),n=zi(vi(e*8)),s=_e(e*2)*.12;i[1]=-.34,i[2]=-.1,mn(i,[-.17+s,-.04+t*.2,.34],[.17+s,-.04+n*.2,.34]),i[6]=.16,i[9]=.08+t*.18,i[7]=s*1.6,si(i,[.22,rt(_e(e*8))*.03,.22,-rt(_e(e*8))*.3],[-.22,0,.22])},emote_huhn(i,e){let t=_e(e*9),n=_e(e*4.5);i[18]=-1,i[19]=.4+t*.6,i[20]=-.5,i[21]=1,i[22]=.4+t*.6,i[23]=-.5,mn(i,[-.15,.03,.08],[.15,.03,.08]),i[1]=-.22+zi(n)*.05,i[6]=.35,i[2]=-.08,i[9]=-.25+rt(t)*.25,i[4]=n*.3,si(i,[.14,rt(n)*.12,.04],[-.14,rt(-n)*.12,.04])},emote_gruppe(i,e){Ln(i);let t=e*4,n=_e(t);i[38]=-e*.9,i[1]=-.04+zi(n)*.05,mn(i,[-.52,.2+n*.05,.02],[.52,.2+n*.05,.02]),si(i,[.12,rt(n)*.16,rt(n)*.26,-rt(n)*.4],[-.12,rt(-n)*.16,rt(-n)*.26,-rt(-n)*.4]),i[8]=n*.08,i[6]=-.05},emote_felix(i,e){Ln(i);let t=e*3.7,n=_e(t),s=vi(t),r=e%6.8/6.8;if(i[0]=n*.07,i[1]=-.055+zi(s)*.045,i[4]=n*.42,i[5]=s*.09,i[7]=-n*.5,i[8]=-s*.09,i[9]=.06+zi(n)*.12,i[11]=n*.2,i[10]=-n*.25,mn(i,[-.18-rt(n)*.26,.06+rt(n)*.42,.26-rt(n)*.12],[.18+rt(-n)*.26,.06+rt(-n)*.42,.26-rt(-n)*.12]),si(i,[.12+rt(n)*.08,rt(s)*.07,n*.1,rt(s)*.5],[-.12-rt(-n)*.08,rt(-s)*.07,-n*.1,rt(-s)*.5]),r>.72){let a=(r-.72)/.28,o=a*a*(3-2*a);i[38]=o*rn*2,i[1]-=_e(a*rn)*.06}},sieg_faust(i,e){jo.emote_siegerpose(i,e),i[13]+=zi(_e(e*4))*-.12*(e%3<1.6?1:0)},sieg_verbeugung(i,e){let t=En(1,xi(0,_e(e*1.3)));Ln(i),i[6]=t*.95,i[3]=t*.35,i[2]=-t*.12,i[9]=t*.5,mn(i,[-.05-.22*(1-t),-.02-.2*(1-t),.2*t+.05],[.3+t*.2,-.2+t*.3,-t*.1]),si(i,[.1,0,t*.16],[-.1,0,-t*.1,t*.2])},sieg_salto(i,e){let n=e%2.2/2.2,s=xi(0,En(1,(n-.22)/.42));Ln(i);let r=_e(s*rn)*.95,a=_e(s*rn);i[1]=n<.22?-_e(n/.22*rn)*.26:r,i[39]=-s*rn*2,n>.64?(i[1]=-_e(En(1,(n-.64)/.2)*rn)*.16,mn(i,[-.24,.5,.05],[.24,.5,.05])):mn(i,[-.2,.3-a*.4,.2],[.2,.3-a*.4,.2]),si(i,[.1,r+a*.35,a*.22],[-.1,r+a*.35,a*.22])},sieg_krone(i,e){let t=En(1,e/1.2),n=t*t*(3-2*t);Ln(i),mn(i,[-.13,-.05+.62*n,.22-.16*n],[.13,-.05+.62*n,.22-.16*n]),i[6]=-.06,i[9]=-.2+.1*_e(e*2),si(i,[.16,0,.02],[-.16,0,-.02])},sieg_tanz(i,e){jo.emote_schritttanz(i,e*1.15),i[13]+=.3,i[16]+=.3}};var ct=(i,e,t)=>new P(i,e,t),wd={bauch:ct(0,1.06,0),brust:ct(0,1.22,0),hals:ct(0,1.475,-.01),armL:ct(.172,1.405,-.005),armR:ct(-.172,1.405,-.005),beinL:ct(.092,.93,0),beinR:ct(-.092,.93,0)},el={oaL:ct(.194,-.186,-.007),uaL:ct(.179,-.169,.018),oaR:ct(-.194,-.186,-.007),uaR:ct(-.179,-.169,.018),osL:ct(.013,-.415,.012),usL:ct(.007,-.42,-.03),osR:ct(-.013,-.415,.012),usR:ct(-.007,-.42,-.03)},gM={pistole:[0,-.03,.02],mp:[0,-.01,.17],sturmgewehr:[0,0,.3],schrotflinte:[0,-.02,.27],scharfschuetze:[0,0,.3],raketenwerfer:[0,-.06,.24]},Ed=new Nt,vM=new Nt,$s=new Ae,cg=new Ae,Qo=new Bn(0,0,0,"YXZ"),Ii=ct(),zr=ct(),za=ct(),Td=ct(),hg=ct(),Ir=new Nt,Ki=new Nt,Sh=new Nt,Ad=new Nt,Rd=new Nt,Cd=new Nt,ug=new Nt,zd=new Nt,wh=ct(),Eh=ct(),Th=ct(),Id=ct(),Pd=ct(),Ah=ct(),Rh=ct();function Ia(i,e,t){return za.copy(e).normalize(),Td.crossVectors(za,t).normalize(),hg.crossVectors(Td,za),i.makeBasis(Td,za,hg)}var Pa={};for(let i of"LR")Pa["oa"+i]=new Ae().copy(Ia($s,el["oa"+i],ct(0,0,-1))).transpose(),Pa["ua"+i]=new Ae().copy(Ia($s,el["ua"+i],ct(0,0,-1))).transpose(),Pa["os"+i]=new Ae().copy(Ia($s,el["os"+i],ct(0,0,1))).transpose(),Pa["us"+i]=new Ae().copy(Ia($s,el["us"+i],ct(0,0,1))).transpose();var fg=Object.fromEntries(Object.entries(el).map(([i,e])=>[i,e.length()])),Dd=new Map;function Ch(i){if(!Dd.has(i)){let e=Ri({fein:!0,lack:!0}),t=Zt[i];if(e.userData.lack={value:new $e(1,1,1,-1)},t?.farbe){let n=new ce(t.farbe);e.userData.lack.value.set(n.r,n.g,n.b,t.muster)}Dd.set(i,e)}return Dd.get(i)}var xM=null,kn=()=>Ch("lack_keiner"),dg={rostbart:[1.3,.05,.2]},_M={astronaut_jj:-.34,astronaut:-.26,goldritter:-.24,sonnenklinge:-.21,rostbart:-.26,jaro:-.2,rubina:-.13,leander:-.15},Da=class{constructor(e,{schatten:t=!0}={}){this.kos=e,this.wurzel=new ht,this.leib=new ht,this.wurzel.add(this.leib),this.halter=new ht,this.leib.add(this.halter),this.p=new Float32Array(Jo),this.ziel=new Float32Array(Jo),this.von=new Float32Array(Jo),this.misch=1,this.zustand="",this.phase=Math.random(),this.t=Math.random()*20,this.gang=Jm(e.outfit),this.stufe=-1,this.schatten=t,this.netze=[],this.bereit=!1,this.inhalt=null,this.rueck=0,this.hieb=9,this.stauch=0,this.uw=[0,0,0],Ca(this.p,this.t,this.gang),this.laden(e.outfit)}async laden(e){let t;try{t=await yd(e)}catch{t=await yd("rekrut")}if(this.weg)return;let n=t.knochen.map(o=>{let l=new Is;return l.name=o.name,l.position.copy(o.ort),l});t.knochen.forEach((o,l)=>(o.eltern>=0?n[o.eltern]:this.leib).add(n[l])),this.k=Object.fromEntries(n.map(o=>[o.name,o]));let s=new or(n,t.umkehr);this.stoff=Ri({fein:!0,blitz:!0,schuh:!0,bild:t.bild}),this.stoff.userData.blitz={value:new $e(1,1,1,0)},this.stoff.userData.schuh={value:new $e(1,1,1,0)};let r=Zt[this.kos.schuhe];if(r?.farbe){let o=new ce(r.farbe);this.stoff.userData.schuh.value.set(o.r,o.g,o.b,1)}t.netze.forEach((o,l)=>{let c=new ar(o,this.stoff);c.boundingSphere=new jt(ct(0,1,0),1.9),c.bind(s,new Ae),c.castShadow=this.schatten,c.receiveShadow=!0,c.visible=!1,this.leib.add(c),this.netze[l]=c});let a=Zt[this.kos.ruecken];if(a&&!a.leer&&wt[a.id]){let o=new ve(wt[a.id],kn());o.position.set(0,.1,_M[e]??-.115),o.castShadow=this.schatten,this.k.brust.add(o),this.ruecken=o}this.bereit=!0,this.stufe=-1,this.setzeStufe(this.sollStufe??0)}setzeStufe(e){this.sollStufe=e,!(!this.bereit||e===this.stufe)&&(this.stufe=e,this.netze.forEach((t,n)=>{t.visible=n===e}),this.ruecken&&(this.ruecken.geometry=e>0&&wt[this.kos.ruecken+"__f"]||wt[this.kos.ruecken]),this.ding&&(this.ding.geometry=e>1&&wt[this.inhalt+"__f"]||wt[this.inhalt]))}halten(e){if(this.inhalt!==e&&(this.inhalt=e,this.ding&&this.halter.remove(this.ding),this.ding=null,!(!e||!wt[e]))){if(this.ding=new ve(wt[e],xt[e]?Ch(this.kos.waffenlack||"lack_keiner"):kn()),this.ding.castShadow=this.schatten,dg[this.kos.outfit]){let[t,n,s]=dg[this.kos.outfit];this.ding.scale.setScalar(t),this.ding.position.set(0,n,s)}this.halter.add(this.ding)}}gleiten(e){!!this.gleiter!==e&&(e?(this.gleiter=new ve(wt[this.kos.gleiter]||wt.gleiter_standard,xM||=Ri({fein:!0,beidseitig:!0})),this.gleiter.castShadow=!0,this.gleiter.position.set(0,1.96,.03),this.gleiter.scale.setScalar(.01),this.wurzel.add(this.gleiter)):(this.wurzel.remove(this.gleiter),this.gleiter=null))}blitzen(e=1,t=1,n=1){this.stoff&&this.stoff.userData.blitz.value.set(e,t,n,.7)}bewegen(e,t){this.t+=e;let n=this.ziel,s=Math.sin(t.gier||0),r=Math.cos(t.gier||0),a=(t.vx||0)*r-(t.vz||0)*s,o=(t.vx||0)*s+(t.vz||0)*r,l=Math.hypot(a,o);this.phase=(this.phase+eg(l)*e)%1,this.hieb+=e,this.rueck=Math.max(0,this.rueck-e*7),this.stauch=Math.max(0,this.stauch-e*3.4);let c;if(t.emote&&jo[t.emote])this.emote!==t.emote&&(this.emote=t.emote,this.emoteT=0),this.emoteT+=e,Ca(n,this.t,this.gang),jo[t.emote](n,this.emoteT),c=t.emote,this.halten(null);else{if(this.emote=null,t.sitz)Ca(n,this.t,this.gang),og(n,t.sitz.art,t.sitz.platz,t.sitz.lenk||0,this.t),c="sitz",this.halten(null);else if(t.modus==="luft")Ca(n,this.t,this.gang),this.halten(null),t.gleiter?ag(n,this.t,a,o):rg(n,this.t),c=t.gleiter?"gleiter":"sturz";else{let u=t.wasser;if(Qm(n,this.phase,a,o,this.t,this.gang,t.duck),c=(t.duck?"duck":"steh")+(t.zielt?"z":""),u)lg(n,this.t,l),c="wasser",this.halten(null);else{t.boden||(sg(n,t.vy||0,this.t),c="luft");let f=t.halt;if(xt[f]){this.halten(f);let d=t.zielt||t.schiesst;tg(n,f,d&&!(t.sprint&&!t.schiesst),t.neig||0,this.t,this.rueck,t.laedt?(this.ladeT=((this.ladeT||0)+e/xt[f].laden)%1)||.01:this.ladeT=0),c+=f+(d?"a":"")}else _s[f]?(this.halten(f),t.heilt?ig(n,this.heilT=Math.min(1,(this.heilT||0)+e/_s[f].zeit)):(this.heilT=0,n[12]=-.2,n[13]=-.05,n[14]=.26,n[34]=0),c+=f):f==="hacke"?(this.halten(this.kos.picke),ng(n,t.neig||0,this.hieb/.56),c+="h"):(this.halten(f||null),f&&(n[12]=-.06,n[13]=0,n[14]=.3,n[15]=.14,n[16]=0,n[17]=.3,n[34]=-.5),c+=f)}}if(this.stauch>0){let u=Math.sin(this.stauch*Math.PI)*.2;n[1]-=u,n[6]+=u*1.2}}if(this.greif>0){this.greif=Math.max(0,this.greif-e*2.8);let u=Math.sin(Math.min(1,this.greif)*Math.PI);n[6]+=u*.5,n[1]-=u*.1,n[15]+=(.12-n[15])*u,n[16]+=(-.42-n[16])*u,n[17]+=(.4-n[17])*u,n[37]*=1-u}t.klettert&&(n[1]=.02,n[6]=.22,n[12]=-.15,n[13]=.62,n[14]=.36,n[15]=.15,n[16]=.62,n[17]=.36,n[24]=-.06,n[26]=.1,n[27]=.34,n[29]=.02,n[31]=.22,n[32]=.1,n[37]=0,c+="k"),t.rutscht&&(n[1]=-.62,n[3]=-.35,n[6]=-.1,n[24]=.12,n[25]=.12,n[26]=.62,n[27]=-.5,n[29]=-.14,n[30]=.12,n[31]=.3,n[32]=.1,c+="r"),c!==this.zustand&&(this.zustand=c,this.von.set(this.p),this.misch=0),this.misch=Math.min(1,this.misch+e*(t.schnellmisch||7.5));let h=this.misch*this.misch*(3-2*this.misch);for(let u=0;u<Jo;u++)this.p[u]=this.von[u]+(n[u]-this.von[u])*h;if(this.gleiter&&this.gleiter.scale.setScalar(Math.min(1,this.gleiter.scale.x+e*3.5)),this.stoff){let u=this.stoff.userData.blitz.value;u.w=Math.max(0,u.w-e*4.5)}this.bereit&&this.anwenden(e,l,t)}anwenden(e,t,n){let s=this.p,r=this.k,a=Math.abs(s[39])>1.3?Math.max(0,s[1]):0;if(this.leib.rotation.set(s[39],s[38],0,"YXZ"),s[39]){let u=.95+Math.min(0,s[1]);this.leib.position.set(0,u-u*Math.cos(s[39]),-u*Math.sin(s[39])).applyAxisAngle(Ii.set(0,1,0),s[38])}else this.leib.position.set(0,0,0);this.leib.position.y+=a,wh.set(s[0],.96+s[1]-a,s[2]),this.sprung=a,Ir.setFromEuler(Qo.set(s[3],s[4],s[5])),Ki.setFromEuler(Qo.set(s[6],s[7],s[8])),Sh.slerpQuaternions(Ir,Ki,.45),Ad.setFromEuler(Qo.set(s[9],s[10],s[11])),r.huefte.position.copy(wh),r.huefte.quaternion.copy(Ir),r.bauch.quaternion.copy(Ir).invert().multiply(Sh),r.brust.quaternion.copy(Sh).invert().multiply(Ki),Ed.slerpQuaternions(Ki,Ad,.5),r.hals.quaternion.copy(Ki).invert().multiply(Ed),r.kopf.quaternion.copy(Ed).invert().multiply(Ad),Eh.set(0,.1,0).applyQuaternion(Ir).add(wh).add(Ii.set(0,.16,0).applyQuaternion(Sh)),Rh.set(s[12],s[13],s[14]).applyQuaternion(Ki).add(Eh),zd.setFromEuler(Qo.set(s[34],s[35],s[36])),this.halter.position.copy(Rh),this.halter.quaternion.copy(zd),this.arm("R",Rh,s,18),zr.set(s[15],s[16],s[17]).applyQuaternion(Ki).add(Eh);let o=gM[this.inhalt];o&&s[37]>.01&&zr.lerp(Ii.set(...o).applyQuaternion(zd).add(Rh),s[37]),this.arm("L",Pd.copy(zr),s,21),this.bein("L",s,24),this.bein("R",s,29);let l=this.uw,c=Math.min(1.15,t*.13+(n?.modus==="luft"?.9:0)+Math.max(0,-(n?.vy||0))*.05),h=1-Math.exp(-e*7);for(let u=0;u<3;u++){let f=c*[.55,.4,.3][u]+Math.sin(this.t*(2.1+u*.4)+u)*(.02+t*.008)+Math.max(0,s[6])*(u===0?.6:0)+(s[1]<-.2?.16:0);l[u]+=(f-l[u])*h,r["umhang"+(u+1)]&&r["umhang"+(u+1)].rotation.set(l[u],0,0)}}glied(e,t,n,s,r,a,o,l,c,h){Ii.copy(n).sub(e);let u=fg[r],f=fg[a],d=Math.min(u+f-.004,Math.max(.12,Ii.length()));Ii.normalize(),zr.copy(s).addScaledVector(Ii,-s.dot(Ii)).normalize();let g=(u*u+d*d-f*f)/(2*u*d),_=Math.sqrt(Math.max(0,1-g*g));Id.copy(Ii).multiplyScalar(g).addScaledVector(zr,_),$s.copy(Ia(cg,Id,s)).multiply(Pa[r]),Rd.setFromRotationMatrix($s),za.copy(Ii).multiplyScalar(d).addScaledVector(Id,-u),zr.copy(za),$s.copy(Ia(cg,zr,s)).multiply(Pa[a]),Cd.setFromRotationMatrix($s),c.quaternion.copy(t).invert().multiply(Rd),h.quaternion.copy(Rd).invert().multiply(Cd)}arm(e,t,n,s){let r=this.k;Th.copy(wd["arm"+e]).sub(wd.brust).applyQuaternion(Ki).add(Eh),Ah.set(n[s],n[s+1],n[s+2]).applyQuaternion(Ki).normalize(),this.glied(Th,Ki,t,Ah,"oa"+e,"ua"+e,0,0,r["oberarm"+e],r["unterarm"+e])}bein(e,t,n){let s=this.k;Th.copy(wd["bein"+e]).setY(-.03).applyQuaternion(Ir).add(wh),Pd.set(t[n],t[n+1]-this.sprung,t[n+2]),Ah.set(Math.sin(t[n+4])+(e==="L"?.1:-.1),0,Math.cos(t[n+4])).applyQuaternion(vM.setFromAxisAngle(Ii.set(0,1,0),t[4]*.5)),this.glied(Th,Ir,Pd,Ah,"os"+e,"us"+e,0,0,s["oberschenkel"+e],s["schienbein"+e]),ug.setFromEuler(Qo.set(t[n+3],t[n+4]+t[4]*.5,0)),s["fuss"+e].quaternion.copy(Cd).invert().multiply(ug),s["zeh"+e].rotation.set(-Math.max(0,t[n+3])*.55,0,0)}entfernen(){this.weg=!0,this.wurzel.removeFromParent(),this.stoff?.dispose(),this.netze[0]?.skeleton.dispose()}};var zh=1400,ka=class{constructor(e){this.szene=e,this.faktor=1;let t=new dr;t.setAttribute("position",new Je([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setIndex([0,1,2,0,2,3]),this.ort=new Float32Array(zh*4),this.farbe=new Float32Array(zh*4),this.mehr=new Float32Array(zh*2),t.setAttribute("ort",this.aO=new Hn(this.ort,4).setUsage(Lo)),t.setAttribute("fb",this.aF=new Hn(this.farbe,4).setUsage(Lo)),t.setAttribute("mehr",this.aM=new Hn(this.mehr,2).setUsage(Lo)),this.netz=new ve(t,new st({transparent:!0,depthWrite:!1,blending:ua,blendSrc:sc,blendDst:Kr,vertexShader:"attribute vec4 ort,fb;attribute vec2 mehr;varying vec2 vU;varying vec4 vF;varying float vA;void main(){vU=position.xy*2.0;vF=fb;vA=mehr.y;float c=cos(mehr.x),s=sin(mehr.x);vec4 p=viewMatrix*vec4(ort.xyz,1.0);p.xy+=mat2(c,-s,s,c)*position.xy*ort.w;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 vU;varying vec4 vF;varying float vA;void main(){float r=length(vU),a;float art=floor(vA+0.5);
        if(art<0.5)a=smoothstep(1.0,0.35,r);else if(art<1.5){a=smoothstep(1.0,0.0,r);a*=a;}else if(art<2.5)a=step(max(abs(vU.x),abs(vU.y)),0.82);else if(art<3.5)a=smoothstep(1.0,0.86,r)*smoothstep(0.6,0.84,r);else{float w=atan(vU.y,vU.x);a=smoothstep(0.02,-0.02,r-(0.45+0.4*cos(w*5.0)));}
        if(a<0.01)discard;vec3 c=vF.rgb;a*=vF.a;float gl=art>0.5&&art<1.5?0.0:1.0;gl_FragColor=vec4(c*a,a*gl);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=8,e.add(this.netz),this.l=[],this.spuren=[],this.trumm=[];let n=new fi(.5,.5,1,5,1,!0).rotateX(Math.PI/2).translate(0,0,.5);this.spurnetz=new Ps(n,new Ut({color:16769696,transparent:!0,opacity:.75,depthWrite:!1,blending:Qn}),90),this.spurnetz.count=0,this.spurnetz.frustumCulled=!1,this.trummnetz=new Ps(new zs(1,1,1),new cn({roughness:.85}),220),this.trummnetz.count=0,this.trummnetz.frustumCulled=!1,this.trummnetz.castShadow=!0,this.trummnetz.setColorAt(0,La.set("#fff")),e.add(this.spurnetz,this.trummnetz),this.licht=new fr(16756832,0,16,1.6),e.add(this.licht);let s=new at,r=new Float32Array(900*6);for(let a=0;a<900;a++){let o=Math.random()*40-20,l=Math.random()*24,c=Math.random()*40-20;r.set([o,l,c,o+.05,l+.75,c],a*6)}s.setAttribute("position",new mt(r,3)),this.regennetz=new cr(s,new Ls({color:12900590,transparent:!0,opacity:.34,depthWrite:!1})),this.regennetz.frustumCulled=!1,this.regennetz.visible=!1,e.add(this.regennetz)}teilchen(e,t,n,s,r,a,{farbe:o="#fff",a:l=1,gr:c=.2,gr2:h=c,t:u=.6,schwer:f=0,art:d=0,brems:g=0,dreh:_=0}={}){this.l.length>=zh||(La.set(o),this.l.push({x:e,y:t,z:n,vx:s,vy:r,vz:a,r:La.r,g:La.g,b:La.b,a:l,gr:c,gr2:h,t:u,T:u,schwer:f,art:d,brems:g,w:Math.random()*6.28,dreh:_}))}wolke(e,t,n,s=1,r=.5){t=Math.max(1,Math.round(t*this.faktor));for(let a=0;a<t;a++){let o=Math.random()*6.28,l=Math.random()*2-1,c=Math.sqrt(1-l*l)*s*(.4+Math.random()*.6);this.teilchen(e[0]+Math.cos(o)*c*.06,e[1],e[2]+Math.sin(o)*c*.06,Math.cos(o)*c,l*s*.6+r,Math.sin(o)*c,{...n,farbe:Array.isArray(n.farbe)?n.farbe[a%n.farbe.length]:n.farbe,t:n.t*(.6+Math.random()*.6)})}}spur(e,t,n=.028){this.spuren.length<90&&this.spuren.push({a:new P(...e),b:new P(...t),t:.13,dick:n})}muendung(e,t=1){this.teilchen(...e,0,0,0,{farbe:"#ffc860",art:1,gr:.55*t,gr2:.2,t:.06,a:1.6}),this.teilchen(...e,0,0,0,{farbe:"#fff2c8",art:4,gr:.42*t,gr2:.5*t,t:.05,a:1.2}),this.licht.position.set(...e),this.licht.color.set(16756832),this.licht.intensity=9*t,this.licht.distance=14}einschlag(e,t){let n={holz:["#b98a55","#8a6238"],stein:["#b9b4aa","#8d8880"],metall:["#ffd27a","#cfd6de"],boden:["#8f7a55","#6f8a48"],leib:["#8fd8ff","#ffffff"]}[t]||["#ccc"];this.wolke(e,5,{farbe:n,gr:.07,gr2:.02,t:.5,schwer:11,art:2},2.6,1.6),this.wolke(e,2,{farbe:n[0],gr:.16,gr2:.5,t:.45,a:.45,brems:3},.7,.4)}bruch(e,t,n=1){let s={holz:["#b5834c","#8f6237","#cfa06a"],stein:["#a9a49a","#8a857c","#c4bfb4"],metall:["#9aa6b2","#6f7c89","#c3ccd6"]}[t],r=Math.round(9*n*Math.max(.4,this.faktor));for(let a=0;a<r&&this.trumm.length<220;a++)this.trumm.push({x:e[0]+(Math.random()-.5)*3*n,y:e[1]+.3+Math.random()*2.4*n,z:e[2]+(Math.random()-.5)*3*n,vx:(Math.random()-.5)*5,vy:1+Math.random()*4,vz:(Math.random()-.5)*5,s:[.08+Math.random()*.4,.06+Math.random()*.1,.1+Math.random()*.3],w:Math.random()*6,d:(Math.random()-.5)*14,t:1.3+Math.random()*.6,boden:e[1],f:s[a%3]});this.wolke([e[0],e[1]+1,e[2]],7,{farbe:s[0],gr:.7,gr2:1.9,t:.8,a:.4,brems:2.5},2.6*n,.5)}knall(e,t){this.wolke(e,24,{farbe:["#ffdf80","#ff9a30","#ff5a1c"],art:1,gr:1.7,gr2:.4,t:.42,a:1.7,brems:4},t*3,1),this.wolke(e,18,{farbe:["#4a4644","#6c6661","#322f2e"],gr:1.1,gr2:3.4,t:1.6,a:.6,brems:2.6},t*1.7,2.2),this.wolke(e,20,{farbe:["#ffd27a","#ff8a30"],art:1,gr:.16,gr2:.05,t:.9,schwer:9,a:2},t*3.4,4),this.teilchen(...e,0,0,0,{farbe:"#ffe0b0",art:3,gr:1,gr2:t*3.4,t:.3,a:.8}),this.licht.position.set(e[0],e[1]+1,e[2]),this.licht.color.set(16748608),this.licht.intensity=70,this.licht.distance=34}landung(e,t){let n={t:.9,brems:2},s=[e[0],e[1]+.15,e[2]];if(t==="land_blitz"){for(let r=0;r<14;r++)this.teilchen(e[0]+(Math.random()-.5)*.5,e[1]+r*.8,e[2]+(Math.random()-.5)*.5,0,0,0,{farbe:"#bfe6ff",art:1,gr:1.3,gr2:.2,t:.35,a:2});this.wolke(s,16,{farbe:["#8fd0ff","#fff"],art:1,gr:.24,gr2:.05,a:2,...n},6,2),this.licht.position.set(e[0],e[1]+2,e[2]),this.licht.color.set(9488639),this.licht.intensity=60,this.licht.distance=30}else if(t==="land_feuer")for(let r=0;r<30;r++){let a=r/30*6.28;this.teilchen(e[0]+Math.cos(a),e[1]+.1,e[2]+Math.sin(a),Math.cos(a)*3.4,1.6,Math.sin(a)*3.4,{farbe:r%2?"#ff7a2a":"#ffc040",art:1,gr:.8,gr2:.15,t:.7,a:1.8,brems:2})}else t==="land_blumen"?this.wolke(s,34,{farbe:["#ff9ac8","#ffd0e4","#ff6aa8","#fff2a8"],art:4,gr:.24,gr2:.2,t:2,schwer:2.4,dreh:3,brems:1},3.6,3.6):t==="land_konfetti"?this.wolke(s,44,{farbe:["#ff4a5a","#ffd84a","#4ab8ff","#6ade6a","#c86aff"],art:2,gr:.12,gr2:.1,t:1.9,schwer:4,dreh:8,brems:1},4,5):t==="land_sterne"?(this.wolke(s,34,{farbe:["#ffe9a0","#fff","#ffd060"],art:4,gr:.3,gr2:.05,t:1.7,schwer:1.4,dreh:4,brems:1},4,3.4),this.teilchen(...s,0,0,0,{farbe:"#ffe9a0",art:1,gr:3,gr2:6,t:.4,a:1})):this.wolke(s,14,{farbe:"#cbb892",gr:.5,gr2:1.5,a:.5,...n},3.4,.5)}verschwinden(e){this.wolke([e[0],e[1]+.9,e[2]],30,{farbe:["#8fe6ff","#d8f6ff","#5ab8ff"],art:1,gr:.4,gr2:.08,t:1.1,a:1.7,brems:1.5,schwer:-2},1.8,1.4),this.teilchen(e[0],e[1]+.9,e[2],0,0,0,{farbe:"#a8ecff",art:3,gr:.4,gr2:3.6,t:.45,a:.9})}bild(e,t,n,s){let r=0;for(let a=this.l.length-1;a>=0;a--){let o=this.l[a];if(o.t-=t,o.t<=0){this.l[a]=this.l[this.l.length-1],this.l.pop();continue}let l=Math.exp(-o.brems*t);o.vx*=l,o.vz*=l,o.vy=o.vy*l-o.schwer*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.w+=o.dreh*t}for(let a of this.l){let o=1-a.t/a.T,l=r*4;this.ort[l]=a.x,this.ort[l+1]=a.y,this.ort[l+2]=a.z,this.ort[l+3]=a.gr+(a.gr2-a.gr)*o,this.farbe[l]=a.r,this.farbe[l+1]=a.g,this.farbe[l+2]=a.b,this.farbe[l+3]=a.a*Math.min(1,(1-o)*2.4),this.mehr[r*2]=a.w,this.mehr[r*2+1]=a.art,r++}if(this.netz.geometry.instanceCount=r,this.netz.visible=r>0,r)for(let a of[this.aO,this.aF,this.aM])a.clearUpdateRanges(),a.addUpdateRange(0,r*a.itemSize),a.needsUpdate=!0;r=0,this.spuren=this.spuren.filter(a=>(a.t-=t)>0);for(let a of this.spuren){let o=a.a.distanceTo(a.b),l=1-a.t/.13,c=Math.min(.92,l),h=Math.min(o*(1-c),14);ji.position.copy(a.a).lerp(a.b,c),ji.lookAt(a.b),ji.scale.set(a.dick,a.dick,Math.max(.1,h)),ji.updateMatrix(),this.spurnetz.setMatrixAt(r++,ji.matrix)}this.spurnetz.count=r,r&&(this.spurnetz.instanceMatrix.needsUpdate=!0),r=0,this.trumm=this.trumm.filter(a=>(a.t-=t)>0);for(let a of this.trumm){a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.w+=a.d*t,a.y<a.boden+.05&&(a.y=a.boden+.05,a.vy*=-.3,a.vx*=.6,a.vz*=.6,a.d*=.5);let o=Math.min(1,a.t*2.5);ji.position.set(a.x,a.y,a.z),ji.rotation.set(a.w,a.w*.7,0),ji.scale.set(a.s[0]*o,a.s[1]*o,a.s[2]*o),ji.updateMatrix(),this.trummnetz.setMatrixAt(r,ji.matrix),this.trummnetz.setColorAt(r++,La.set(a.f))}this.trummnetz.count=r,r&&(this.trummnetz.instanceMatrix.needsUpdate=!0,this.trummnetz.instanceColor.needsUpdate=!0),this.licht.intensity*=Math.exp(-t*14),this.regennetz.visible=n&&this.faktor>.3,this.regennetz.visible&&(this.regenT=((this.regenT||0)+t*17)%12,this.regennetz.position.set(s.x,s.y-6+6-this.regenT,s.z))}},ji=new At,La=new ce;var Ge=null,Pr,Lh,bs,kd,tl={gesamt:.7,effekte:1,musik:.5},Ji={x:0,y:0,z:0,gier:0};function gg(){if(Ge){Ge.state==="suspended"&&Ge.resume();return}try{Ge=new AudioContext}catch{return}let i=Ge.createDynamicsCompressor();i.threshold.value=-14,i.connect(Ge.destination),Pr=Ge.createGain(),Pr.connect(i),bs=Ge.createGain(),bs.connect(i);let e=Ge.createBuffer(1,Ge.sampleRate*2,Ge.sampleRate),t=e.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;kd=e;let n=Ge.createBuffer(2,Ge.sampleRate*1.1,Ge.sampleRate);for(let r=0;r<2;r++){let a=n.getChannelData(r);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/a.length,3.2)}Lh=Ge.createConvolver(),Lh.buffer=n;let s=Ge.createGain();s.gain.value=.22,Lh.connect(s).connect(Pr),nl({})}function nl(i){Object.assign(tl,i),Ge&&(Pr.gain.value=tl.gesamt*tl.effekte,bs.gain.value=tl.gesamt*tl.musik*.5)}function vg(i,e){Ji.x=i.x,Ji.y=i.y,Ji.z=i.z,Ji.gier=e}function yM(i,e=90){let t=Ge.createGain();if(!i)return t.connect(Pr),[t,1,0];let n=i.x-Ji.x,s=i.z-Ji.z,r=Math.hypot(n,(i.y??Ji.y)-Ji.y,s);if(r>e)return null;let a=Ge.createStereoPanner(),o=Math.sin(Ji.gier),l=Math.cos(Ji.gier);return a.pan.value=r<.5?0:Math.max(-.85,Math.min(.85,-(n*l-s*o)/r*.85)),t.connect(a),a.connect(Pr),r>14&&a.connect(Lh),[t,Math.pow(1-r/e,2.1),r]}function Ft(i,{t:e=0,dauer:t=.1,art:n="lowpass",von:s=2e3,bis:r=s,q:a=.7,laut:o=.5,an:l=.002}){let c=Ge.createBufferSource(),h=Ge.createBiquadFilter(),u=Ge.createGain(),f=Ge.currentTime+e;c.buffer=kd,h.type=n,h.Q.value=a,h.frequency.setValueAtTime(s,f),h.frequency.exponentialRampToValueAtTime(Math.max(30,r),f+t),u.gain.setValueAtTime(1e-4,f),u.gain.linearRampToValueAtTime(o,f+l),u.gain.exponentialRampToValueAtTime(1e-4,f+t),c.connect(h).connect(u).connect(i),c.start(f,Math.random()),c.stop(f+t+.02)}function ut(i,{t:e=0,dauer:t=.2,art:n="sine",von:s=440,bis:r=s,laut:a=.3,an:o=.004}){let l=Ge.createOscillator(),c=Ge.createGain(),h=Ge.currentTime+e;l.type=n,l.frequency.setValueAtTime(s,h),l.frequency.exponentialRampToValueAtTime(Math.max(20,r),h+t),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(a,h+o),c.gain.exponentialRampToValueAtTime(1e-4,h+t),l.connect(c).connect(i),l.start(h),l.stop(h+t+.02)}var pg={pistole:[.13,3800,190,.6],mp:[.09,4600,230,.45],sturmgewehr:[.17,3300,150,.7],schrotflinte:[.34,2300,95,1],scharfschuetze:[.6,3e3,80,1.1],raketenwerfer:[.5,1500,90,.8]},mg={schuss(i,e){let[t,n,s,r]=pg[e]||pg.pistole;Ft(i,{dauer:t,von:n,bis:260,laut:r}),Ft(i,{dauer:.03,art:"highpass",von:3e3,laut:r*.6}),ut(i,{dauer:t*.8,von:s,bis:40,laut:r*.8}),e==="schrotflinte"&&(Ft(i,{t:.42,dauer:.05,art:"bandpass",von:1800,laut:.25}),Ft(i,{t:.54,dauer:.05,art:"bandpass",von:1300,laut:.25}))},knall(i){Ft(i,{dauer:1.3,von:1400,bis:60,laut:1.3}),ut(i,{dauer:.7,von:110,bis:26,laut:1.1})},schritt(i,e){e==="hart"?Ft(i,{dauer:.05,art:"bandpass",von:900,bis:400,laut:.22}):e==="holz"?(ut(i,{dauer:.07,von:170,bis:90,laut:.16}),Ft(i,{dauer:.04,art:"bandpass",von:700,laut:.14})):e==="wasser"?Ft(i,{dauer:.22,art:"bandpass",von:700,bis:1700,laut:.25}):Ft(i,{dauer:.09,art:"bandpass",von:420,bis:800,q:.5,laut:.18})},hieb(i,e){e==="metall"?(ut(i,{dauer:.35,art:"triangle",von:920,bis:870,laut:.22}),ut(i,{dauer:.22,von:2360,laut:.1})):e==="stein"?(Ft(i,{dauer:.09,art:"bandpass",von:2400,bis:1100,laut:.55}),ut(i,{dauer:.06,art:"square",von:420,bis:200,laut:.07})):(ut(i,{dauer:.12,von:230,bis:95,laut:.45}),Ft(i,{dauer:.07,art:"bandpass",von:1e3,laut:.35}))},schwung(i){Ft(i,{dauer:.2,art:"bandpass",von:500,bis:1900,q:1.2,laut:.16,an:.07})},bruch(i,e){for(let t=0;t<5;t++)Ft(i,{t:t*.035+Math.random()*.03,dauer:.11,art:"bandpass",von:e==="metall"?2600:e==="stein"?900:1300,bis:300,laut:.4})},bau(i,e){ut(i,{dauer:.09,art:"triangle",von:e==="metall"?620:e==="stein"?260:330,bis:160,laut:.35}),Ft(i,{dauer:.06,art:"bandpass",von:e==="metall"?3e3:1200,laut:.3}),ut(i,{t:.06,dauer:.08,von:520,bis:700,laut:.1})},truhe(i){[523,659,784,1047,1319].forEach((e,t)=>ut(i,{t:t*.07,dauer:.55,art:"triangle",von:e,laut:.16})),Ft(i,{dauer:.25,art:"bandpass",von:500,bis:300,laut:.4})},nehmen(i){ut(i,{dauer:.09,art:"triangle",von:640,bis:900,laut:.2}),ut(i,{t:.05,dauer:.1,art:"triangle",von:960,laut:.14})},traf(i,e){ut(i,{dauer:.07,art:"square",von:e?1900:1200,bis:e?2300:1e3,laut:.1}),e&&ut(i,{t:.05,dauer:.12,von:2600,laut:.12})},aus(i){[784,1047,1568].forEach((e,t)=>ut(i,{t:t*.08,dauer:.35,art:"triangle",von:e,laut:.24}))},autsch(i){Ft(i,{dauer:.12,von:700,bis:150,laut:.6}),ut(i,{dauer:.15,von:150,bis:60,laut:.5})},laden(i){[0,.14,.4].forEach((e,t)=>Ft(i,{t:e,dauer:.045,art:"bandpass",von:[1700,1200,2300][t],q:2,laut:.4}))},heilen(i){[392,523,659].forEach((e,t)=>ut(i,{t:t*.09,dauer:.4,von:e,laut:.18}))},klick(i){ut(i,{dauer:.045,art:"triangle",von:760,bis:900,laut:.12})},kauf(i){[523,784,1047,1319,1568].forEach((e,t)=>{ut(i,{t:t*.06,dauer:.6,art:"triangle",von:e,laut:.17}),ut(i,{t:t*.06,dauer:.5,von:e*2,laut:.05})})},nein(i){ut(i,{dauer:.14,art:"square",von:190,bis:150,laut:.09})},warnung(i){for(let e=0;e<3;e++)ut(i,{t:e*.42,dauer:.36,art:"sawtooth",von:300,bis:480,laut:.12,an:.08});Ft(i,{dauer:2.2,von:200,bis:700,laut:.3,an:.8})},sieg(i){[[523,0],[523,.14],[523,.28],[698,.42],[659,.8],[698,.96],[784,1.12],[1047,1.4]].forEach(([e,t])=>{for(let n of[1,1.26,1.5])ut(i,{t,dauer:.55,art:"triangle",von:e*n,laut:.12})})},ende(i){[392,349,311,262].forEach((e,t)=>ut(i,{t:t*.22,dauer:.6,art:"triangle",von:e,laut:.2}))},landung(i){Ft(i,{dauer:.35,von:600,bis:90,laut:.7}),ut(i,{dauer:.2,von:120,bis:45,laut:.6})},gleiter(i){Ft(i,{dauer:.4,art:"bandpass",von:400,bis:1200,laut:.4,an:.05})},donner(i){Ft(i,{dauer:2.6,von:320,bis:45,laut:.7,an:.05})},punkte(i){ut(i,{dauer:.12,art:"triangle",von:988,laut:.14}),ut(i,{t:.08,dauer:.28,art:"triangle",von:1319,laut:.14})}};function He(i,e=null,t=90,n){if(!Ge||Ge.state!=="running")return;let s=yM(e,t);s&&(s[0].gain.value=s[1],s[2]>60?setTimeout(()=>mg[i](s[0],n),s[2]*2.2):mg[i](s[0],n))}var Ld={};function Dr(i,e,t=1){if(!Ge||Ge.state!=="running")return;let n=Ld[i];if(!n){if(e<.004)return;let s=Ge.createGain(),r=Ge.createBiquadFilter();s.gain.value=0,r.connect(s).connect(Pr);let a;if(i==="motor"){a=Ge.createOscillator(),a.type="sawtooth",r.type="lowpass",r.frequency.value=420;let o=Ge.createOscillator();o.type="square";let l=Ge.createGain();l.gain.value=.5,o.connect(l).connect(r),o.start(),n={zweit:o}}else if(i==="summen"){a=Ge.createOscillator(),a.type="sine",r.type="lowpass",r.frequency.value=900;let o=Ge.createOscillator(),l=Ge.createGain();o.frequency.value=5.2,l.gain.value=9,o.connect(l).connect(a.frequency),o.start();let c=Ge.createOscillator();c.frequency.value=495;let h=Ge.createGain();h.gain.value=.4,c.connect(h).connect(r),c.start()}else a=Ge.createBufferSource(),a.buffer=kd,a.loop=!0,r.type=i==="regen"?"highpass":"bandpass",r.frequency.value={wind:420,sturm:190,regen:2600}[i],r.Q.value=.6;a.connect(r),a.start(),n=Ld[i]={...n,q:a,g:s,f:r}}n.g.gain.setTargetAtTime(e,Ge.currentTime,.12),n.q.frequency&&n.q.frequency.setTargetAtTime((i==="motor"?46:330)*t,Ge.currentTime,.07),n.zweit&&n.zweit.frequency.setTargetAtTime(23*t,Ge.currentTime,.07)}function xg(){for(let i of Object.keys(Ld))Dr(i,0)}var Ih=null,Ph=0,bM=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],Dh=i=>440*Math.pow(2,(i-69)/12);function kh(i){if(!i){clearInterval(Ih),Ih=null;return}Ih||(Ih=setInterval(()=>{if(!Ge||Ge.state!=="running"||document.hidden)return;let e=bM[Math.floor(Ph/16)%4],t=Ph%16;if(t===0)for(let n of e)ut(bs,{dauer:3.6,art:"triangle",von:Dh(n),laut:.09,an:.5});(t%8===0||t===11)&&ut(bs,{dauer:.5,art:"sine",von:Dh(e[0]-12),bis:Dh(e[0]-12),laut:.4}),[0,3,6,8,11,14].includes(t)&&ut(bs,{dauer:.5,art:"triangle",von:Dh(e[Ph*7%4]+12+(t===14?12:0)),laut:.13}),t%8===4&&Ft(bs,{dauer:.16,art:"bandpass",von:1700,laut:.22}),t%4===0&&ut(bs,{dauer:.16,von:130,bis:42,laut:.55}),t%2===0&&Ft(bs,{dauer:.04,art:"highpass",von:7e3,laut:.1}),Ph++},145))}var il=[["Bewegung",[["vor","Vorw\xE4rts bewegen",["KeyW","ArrowUp"]],["links","Nach links bewegen",["KeyA","ArrowLeft"]],["zurueck","R\xFCckw\xE4rts bewegen",["KeyS","ArrowDown"]],["rechts","Nach rechts bewegen",["KeyD","ArrowRight"]],["ducken","Ducken, im Sprint rutschen",["ControlLeft","KeyC"]],["sprint","Sprinten",["ShiftLeft"]],["autolauf","Automatisch rennen",["Equal","NumLock"]],["sprung","Springen, Gleiter",["Space"]]]],["Kampf",[["feuer","Schie\xDFen",["Maus0"]],["zielen","Zielen",["Maus2"]],["nachladen","Nachladen",["KeyR"]],["nutzen","Aufheben und benutzen",["KeyE"]],["hacke","Spitzhacke",["KeyF"]],["slot1","Waffenslot 1",["Digit1"]],["slot2","Waffenslot 2",["Digit2"]],["slot3","Waffenslot 3",["Digit3"]],["slot4","Waffenslot 4",["Digit4"]],["slot5","Waffenslot 5",["Digit5"]],["fernrohr","Zielfernrohr umschalten",["CapsLock"]]]],["Bauen",[["modus","Baumodus wechseln",["KeyQ"]],["wand","Wand",["Maus4","KeyZ"]],["boden","Boden",["KeyT","KeyX"]],["rampe","Treppen",["CapsLock"]],["dach","Dach",["KeyV"]],["setzen","Geb\xE4ude platzieren",["Maus0"]],["reparieren","Reparieren",["KeyH"]],["drehen","Geb\xE4ude drehen",["KeyR"]],["material","Baumaterial \xE4ndern",["Maus2"]],["bearbeiten","Geb\xE4ude bearbeiten",["Maus3","KeyG"]],["bestaetigen","\xC4nderung best\xE4tigen",["KeyG"]],["zurueckbau","\xC4nderung zur\xFCcksetzen",["Maus2"]]]],["Sonstiges",[["emote","Emotes",["KeyB"]],["karte","Karte",["KeyM"]],["inventar","Inventar",["Tab","KeyI"]],["ablegen","Im Inventar fallen lassen",["KeyX"]]]]],yg=Object.fromEntries(il.flatMap(([,i])=>i.map(([e,t,n])=>[e,{name:t,std:n}]))),Qi=i=>Ye().tasten?.[i]||yg[i].std,Nd=(i,e)=>Qi(i).includes(e),bg=()=>new Set(Object.keys(yg).flatMap(Qi));function Mg(i,e,t){let n=[...Qi(i)];if(t){let s=n.indexOf(t);s>=0&&n.splice(s,1),n.splice(e,e<n.length?1:0,t)}else n.splice(e,1);Fs({tasten:{...Ye().tasten,[i]:n.slice(0,2)}})}var Sg=()=>Fs({tasten:{}}),wg=null;navigator.keyboard?.getLayoutMap?.().then(i=>{wg=i}).catch(()=>{});var _g={Space:"Leer",ShiftLeft:"Shift",ShiftRight:"Shift R",ControlLeft:"Strg",ControlRight:"Strg R",AltLeft:"Alt",AltRight:"Alt Gr",CapsLock:"Caps",Tab:"Tab",NumLock:"Num",Enter:"Enter",Backspace:"R\xFCck",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Equal:"=",Maus0:"LMB",Maus1:"Rad",Maus2:"RMB",Maus3:"M4",Maus4:"M5"};function sl(i){if(!i)return"";if(_g[i])return _g[i];let e=wg?.get(i);return e?e.toUpperCase():i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num ")}var an=i=>sl(Qi(i)[0]);var Ud=new fi(1,1,1,24,1,!0).translate(0,.5,0),MM=new Vn(2,2).rotateX(-Math.PI/2),Fd=i=>new st({transparent:!0,depthWrite:!1,side:Pt,blending:Qn,uniforms:{f:{value:new ce(i)},z:Yt.uZeit,k:{value:1}},vertexShader:"varying vec2 u;varying float r;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);r=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float r;uniform vec3 f;uniform float z,k;void main(){float h=clamp(1.0-u.y,0.0,1.0);float s=0.75+0.25*sin(u.y*42.0-z*5.0+sin(u.x*25.13)*1.5);float a=pow(clamp(r,0.0,1.0),1.7)*h*h*s;gl_FragColor=vec4(f*a*k,a);}"}),SM=i=>new st({transparent:!0,depthWrite:!1,blending:Qn,uniforms:{f:{value:new ce(i)},z:Yt.uZeit,k:{value:1},voll:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec2 u;uniform vec3 f;uniform float z,k,voll;void main(){float r=length(u),w=atan(u.y,u.x);float a=smoothstep(0.03,0.0,abs(r-0.94))+smoothstep(0.015,0.0,abs(r-0.8))*0.6;a+=smoothstep(0.05,0.0,abs(r-0.87))*step(0.55,fract(w*1.9099+z*0.15));a+=step(r,0.8)*step((w+3.14159)/6.28318,voll)*0.35;a+=smoothstep(1.0,0.2,r)*0.10*step(r,0.94);gl_FragColor=vec4(f*a*k,a);}"}),Nh=class{constructor(e,t){this.szene=e,this.splitter=new Map,this.gold=Fd("#ffb52e"),this.blau=Fd("#59c8ff"),this.stoff=kn(),this.krone=new ht,this.kopf=new ve(wt.krone_gross,this.stoff),this.kopf.castShadow=!0,this.saeule=new ve(Ud,this.gold),this.saeule.scale.set(1.1,120,1.1),this.krone.add(this.kopf,this.saeule),this.krone.visible=!1,this.kreis=new ve(MM,SM("#ffc24a")),this.kreis.scale.setScalar(7),this.kreis.position.set(0,t+.09,0),this.licht=new ve(Ud,Fd("#ffc24a")),this.licht.scale.set(3.4,150,3.4),this.licht.position.set(0,t,0),e.add(this.krone,this.kreis,this.licht)}bild(e,t,n,s,r,a,o){if(!e)return;let l=new Set;for(let[f,d,g,_]of e.s){l.add(f);let m=this.splitter.get(f);if(!m){m=new ht;let v=new ve(wt.kronensplitter,this.stoff),x=new ve(Ud,this.blau);v.castShadow=!0,x.scale.set(.55,90,.55),m.add(v,x),m.position.set(d,g,_),this.szene.add(m),this.splitter.set(f,m)}let p=m.children[0],y=Math.hypot(d-a.x,_-a.z);p.visible=y<160,p.position.y=.75+Math.sin(s*2+f)*.1,p.rotation.set(.25,s*1.3+f,0),m.children[1].scale.x=m.children[1].scale.z=.4+Math.min(2.2,y*.008),y<45&&Math.random()<r*7&&o.teilchen(d+Math.random()-.5,g+.4+Math.random(),_+Math.random()-.5,0,.9,0,{farbe:Math.random()<.5?"#8fe0ff":"#ffd878",art:1,gr:.12,gr2:.02,t:1.1,a:1.8})}for(let[f,d]of this.splitter)l.has(f)||(this.szene.remove(d),this.splitter.delete(f));let c=e.k,h=!c&&e.n>=3;if(this.kreis.visible=!c,this.licht.visible=h,this.kreis.material.uniforms.k.value=h?1.3:.35,this.kreis.material.uniforms.voll.value=e.f,this.krone.visible=!!c,!c)return;let u=c[0]&&t.get(c[0]);u?this.krone.position.set(u.x,u.y,u.z):this.krone.position.lerp(wM.set(c[1],c[2],c[3]),c[0]?1-Math.exp(-r*6):1),this.kopf.position.y=c[0]?2.02+Math.sin(s*2.2)*.04:.55+Math.sin(s*2)*.12,this.kopf.rotation.y=s*1.1,this.kopf.scale.setScalar(c[0]===n?.5:c[0]?.72:1.5),this.saeule.visible=c[0]!==n,this.gold.uniforms.k.value=c[0]?.8:1.3,Math.random()<r*14&&o.teilchen(this.krone.position.x+(Math.random()-.5)*.6,this.krone.position.y+this.kopf.position.y+.2,this.krone.position.z+(Math.random()-.5)*.6,0,.5,0,{farbe:"#ffd878",art:1,gr:.1,gr2:.02,t:.9,a:1.8})}},wM=new P;var Uh=.5555*Math.PI/180,Na=i=>xt[i]?.name||_s[i]?.name||(i.startsWith("mun_")?$o[i.slice(4)][0]:i.startsWith("mat_")?Pm[i.slice(4)]:i);var Od=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t},Bd=new Map,EM=i=>{if(!Bd.has(i)){let e=Ri({fein:!0});e.color.set(i),Bd.set(i,e)}return Bd.get(i)},Fh=new Map;function TM(i){return Fh.has(i)||Fh.set(i,Bm(i).then(e=>({raeder:e.raeder,stoff:e.bild?Ri({fein:!0,bild:e.bild}):kn()})).catch(e=>{throw Fh.delete(i),e})),Fh.get(i)}function Yd(i,e=!1){let t=Zt[i]||Zt.auto_gelaende,n=t.wagen,s=new ht,r=e?"__f":"",a=(o,l)=>{let c=new ve(Rr[o+r]||Rr[o],l);return c.castShadow=c.receiveShadow=!0,c.userData.n=o,c};return s.userData.art=n,t.form?(s.userData.raeder=[],s.userData.radius=.4,TM(t.form).then(o=>{s.add(a(t.form,o.stoff));for(let[l,c]of o.raeder){let h=new ht;h.position.copy(c),h.rotation.order="YXZ",h.add(a(l,o.stoff)),s.add(h),s.userData.raeder.push(h)}s.userData.radius=o.raeder[0]?.[1].y||.4,s.userData.neu=!0}).catch(()=>{}),s):(s.add(a(n+"_lack",EM(t.lack)),a(n+"_teile",kn())),s.userData.raeder=(bh[n]?.raeder||[]).map(o=>{let l=new ht,c=a(n+"_rad",kn());return l.position.set(...o),l.rotation.order="YXZ",o[0]<0&&(c.rotation.y=Math.PI),l.add(c),s.add(l),l}),s.userData.radius=bh[n]?.raeder[0]?.[1]||.4,s)}var Oh=null;function AM(){if(Oh)return Oh;let i=document.createElement("canvas");i.width=32,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,128,0,0);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.35,"rgba(255,255,255,.28)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,128),e.globalCompositeOperation="destination-in";let n=e.createLinearGradient(0,0,32,0);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.5,"#000"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,32,128),Oh=new la(i),Oh}var RM=new Vn(1.5,1.5).rotateX(-Math.PI/2),Hd=null,Vd=new Map;function CM(i){if(!Hd){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,4,64,64,63);n.addColorStop(0,"rgba(255,255,255,.7)"),n.addColorStop(.55,"rgba(255,255,255,.28)"),n.addColorStop(.8,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),Hd=new la(e)}return Vd.has(i)||Vd.set(i,new Ut({map:Hd,color:i,transparent:!0,depthWrite:!1,blending:Qn,opacity:.8})),Vd.get(i)}var Gd=new Map,Wd=i=>(Gd.has(i)||Gd.set(i,new Ut({map:AM(),color:i,transparent:!0,depthWrite:!1,blending:Qn,side:Pt,opacity:.75})),Gd.get(i)),$d=(()=>{let i=new Vn(.55,1.3).translate(0,.65,0),e=i.clone().rotateY(Math.PI/2),t=new at;for(let n of["position","normal","uv"])t.setAttribute(n,new Je([...i.attributes[n].array,...e.attributes[n].array],i.attributes[n].itemSize));return t.setIndex([...i.index.array,...[...i.index.array].map(n=>n+4)]),t})(),Bh=class{constructor(e,t,n){Object.assign(this,{buehne:e,netz:t,hud:n}),this.laeuft=!1,this.kamera=new It(68,1,.08,1700),this.tasten=new Set;for(let[s,r]of Object.entries({b:"bild",schuss:"schuss",weg:"weg",teil:"teil",aendern:"aendern",aus:"aus",knall:"knall",hieb:"hieb",truhe:"truhe",kapsel:"kapsel",landung:"landung",traf:"traf",getroffen:"getroffen",ernte:"ernte",punkte:"punkte",nahm:"nahm",sturm:"sturmMeldung",sturmzieht:"sturmZieht",sieg:"sieg",ergebnis:"ergebnis",start:"startMeldung",splitter:"splitter",krone:"krone",wieder:"wieder",zurueck:"zurueck",teilhp:"teilhp",aufgaben:"aufgaben",griff:"griff",duell:"duell",duellpunkt:"duellpunkt"}))t.auf(s,a=>this.laeuft&&this["m_"+r]?.(a));this.eingabenHoeren()}starten(e){this.beenden();let t=Ye();this.m=e,this.szene=new Ei,this.himmel=new Ta(this.szene,this.buehne.r),this.wetter=Object.keys(vh)[[0,0,1,2,0,3,1][e.saat%7]],this.himmel.setze(this.wetter),this.welt=vm(e.saat,e.modus==="duell"?"arena":"insel"),this.raum=new Go(this.welt.g);let n=1,s=new Set(e.weg);this.welt.teile=this.welt.teile.filter(r=>(r.id=n++,!s.has(r.id)));for(let r of this.welt.teile)this.raum.hinein(r);this.insel=new Mh(this.szene,this.welt,this.himmel),this.effekte=new ka(this.szene),this.plan=new Map;for(let r of e.teile)this.teilDazu(r);this.leute=new Map,this.briefe=new Map,this.wagen=new Map,this.raum.wagen=this.wagen,this.beute=new Map,this.raketen=new Map,this.truhen=new Map;for(let[r,a,o,l,c,h,u]of e.truhen)this.truheDazu(r,a,o,l,c,h,u);this.kapseln=new Map(e.kapseln.map(([r,a,o,l,c])=>[r,{id:r,x:a,y:o,z:l,voll:c}])),this.kapselnetz(),this.k=ph(),this.alt={x:0,y:0,z:0},this.fehler=new P,this.offen=[],this.seq=0,this.stau=[],this.rest=0,this.gier=0,this.neig=0,this.tritt=0,this.ich=null,this.zeit=0,this.serverzeit=null,this.phase="lobby",this.sturm=null,this.bau=null,this.baustoff="holz",this.baudreh=0,this.zoom=0,this.kamweit=2.15,this.lauf=!1,this.tot=!1,this.umbau=null,this.flieger=[],this.n=0,this.sieger=null,this.zielId=null,this.jagd=null,this.kronenbild=e.modus.startsWith("krone")?new Nh(this.szene,this.welt.g.hoehe(0,0)):null,this.schiff=new ve(wt.ast_luftschiff,kn()),this.schiff.visible=!1,this.szene.add(this.schiff),this.geist=new ve(Pn.s_wand_holz,new Ut({color:4897023,transparent:!0,opacity:.42,depthWrite:!1})),this.geist.visible=!1,this.geist.renderOrder=5,this.szene.add(this.geist),this.regeln(),this.laeuft=!0,this.kamera.position.set(60,90,160),this.hud.start(this,e)}regeln(){let e=Ye();this.szene&&(this.himmel.schatten(e.schatten),this.insel.sicht=e.sicht,this.insel.nah=e.detail,this.insel.gras(e.gras),this.effekte.faktor=e.partikel,this.szene.fog.density=Math.max(this.himmel.w.nebel,.55/e.sicht))}beenden(){if(this.laeuft=!1,xg(),!!this.szene){for(let e of this.leute.values())e.figur?.entfernen();this.insel.entfernen(),this.himmel.entfernen(),this.szene=null,this.hud.ende(),document.pointerLockElement&&document.exitPointerLock()}}truheDazu(e,t,n,s,r,a,o){let l=new ht,c=a?"edeltruhe":"truhe",h=new ve(wt[c],kn()),u=new ve(wt[c+"_deckel"],kn()),f=wt[c+"_deckel"].boundingBox||(wt[c+"_deckel"].computeBoundingBox(),wt[c+"_deckel"].boundingBox);u.position.set(0,.42,-.3),h.castShadow=u.castShadow=!0;let d=new ve($d,Wd(a?"#c070ff":"#ffcf5a"));d.scale.set(1.7,.9,1.7),d.position.y=.35,d.visible=!o,o&&(u.rotation.x=-1.7),l.add(h,u,d),l.position.set(t,n,s),this.szene.add(l),this.truhen.set(e,{id:e,x:t,y:n,z:s,edel:a,auf:!!o,g:l,deckel:u,schein:d,w:o?-1.7:0})}kapselnetz(){for(let e of this.kapseln.values()){let t=new ve($d,Wd("#59e0ff"));t.scale.set(4,2.6,4),t.position.set(e.x,e.y+.1,e.z),t.visible=!!e.voll,e.schein=t,this.szene.add(t)}}teilDazu([e,t,n,s,r,a,o=0,l=null]){let c={id:e,t,x:n,y:s,z:r,d:a,v:o,wer:l,form:zt[t].bau};return this.raum.hinein(c),this.insel.hinein(c),c.form&&this.plan.set(Wo(c.form,c),c),c}teilFort(e){let t=this.raum.hinaus(e);return this.insel.hinaus(e),t?.form&&this.plan.delete(Wo(t.form,t)),t}m_teil(e){let t=this.teilDazu(e.t),n=zt[t.t].stoff;He("bau",{x:t.x,y:t.y+1,z:t.z},60,n),this.effekte.wolke([t.x,t.y+.3,t.z],6,{farbe:{holz:"#e0b070",stein:"#c8c4bc",metall:"#bcd0e0"}[n],gr:.4,gr2:1.1,t:.5,a:.4,brems:3},3,.6)}m_aendern(e){this.teilFort(e.t[0]),this.teilDazu(e.t),He("bau",{x:e.t[2],y:e.t[3],z:e.t[4]},40,"holz")}m_weg(e){let t=zt[e.t];this.teilFort(e.id),Math.hypot(e.p[0]-this.kamera.position.x,e.p[2]-this.kamera.position.z)<130&&!t.zier&&(this.effekte.bruch(e.p,t.stoff,t.hp<130?.45:1),He("bruch",{x:e.p[0],y:e.p[1],z:e.p[2]},90,t.stoff)),this.zielId===e.id&&this.hud.teil(null)}m_teilhp(e){if(this.zielId===e.id){let n=this.raum.teile.get(e.id)?.t;n&&(n.hp=e.hp)}let t=this.raum.teile.get(e.id)?.t;t&&(t.hp=e.hp,this.zuletztTeil={id:e.id,zeit:this.zeit})}m_schuss(e){let t=this.leute.get(e.id),n=e.id===this.m.id,s=t?.figur?.halter?t.figur.halter.localToWorld(Nn.set(0,.03,e.w==="pistole"?.2:.55)).toArray():e.l[0]?.slice(0,3);if(s&&(t?.figur&&(t.figur.rueck=1),He("schuss",n?null:{x:s[0],y:s[1],z:s[2]},300,e.w),Math.hypot(s[0]-this.kamera.position.x,s[2]-this.kamera.position.z)<160&&this.effekte.muendung(s,e.w==="schrotflinte"||e.w==="scharfschuetze"?1.6:1),e.l.forEach((r,a)=>{(a%2===0||e.l.length===1)&&this.effekte.spur(s,r,e.w==="scharfschuetze"?.06:.026),r[3]===2?this.effekte.einschlag(r,"leib"):(r[3]===1||this.raum.g.hoehe(r[0],r[2])>r[1]-.3)&&this.effekte.einschlag(r,r[3]?"stein":"boden")}),n)){let r=xt[e.w];this.tritt+=r.rueck*.75,this.gier+=(Math.random()-.5)*r.rueck*.35,this.hud.schuss(),this.wackeln=Math.max(this.wackeln||0,r.rueck*5)}}m_hieb(e){this.effekte.einschlag(e.p,e.s),He("hieb",{x:e.p[0],y:e.p[1],z:e.p[2]},45,e.s)}m_knall(e){this.effekte.knall(e.p,e.r),He("knall",{x:e.p[0],y:e.p[1],z:e.p[2]},320);let t=this.kamera.position.distanceTo(Nn.set(...e.p));this.wackeln=Math.max(this.wackeln||0,1.6*Math.max(0,1-t/50))}m_truhe(e){let t=this.truhen.get(e.id);t&&(t.auf=!0,t.schein.visible=!1,He("truhe",t,50),this.effekte.wolke([t.x,t.y+.6,t.z],22,{farbe:t.edel?["#d8a0ff","#fff"]:["#ffe08a","#fff4c8"],art:1,gr:.22,gr2:.04,t:1.1,a:1.8,schwer:1.5,brems:1.5},2.4,2.6))}m_kapsel(e){let t=this.kapseln.get(e.id);t&&(t.voll=0,t.schein.visible=!1,this.effekte.wolke(e.p,30,{farbe:["#59e0ff","#fff"],art:1,gr:.5,gr2:.1,t:.9,a:1.6,brems:2},5,2),He("truhe",t,60))}m_landung(e){let t=this.leute.get(e.id);t&&(this.effekte.landung([t.x,t.y,t.z],e.art),He("landung",e.id===this.m.id?null:t,60),t.figur&&(t.figur.stauch=1))}m_traf(e){this.hud.treffer(e,this.kamera),He("traf",null,90,e.kopf),this.leute.get(e.id)?.figur?.blitzen(e.schild?.5:1,e.schild?.85:1,1),e.tot&&He("aus")}m_getroffen(e){e.art!=="sturm"&&(He("autsch"),this.wackeln=Math.max(this.wackeln||0,.5)),this.hud.getroffen(e,this.gier,this.k)}m_ernte(e){this.hud.ernte(e)}m_punkte(e){this.hud.punkte(e),He("punkte")}m_aufgaben(e){for(let t of e.l)this.hud.punkte({p:t.lohn,text:"Herausforderung: "+t.name})}m_nahm(e){He("nehmen"),this.hud.meldung(e)}m_sturmMeldung(e){(e.nr>0||this.m.modus!=="uebung")&&this.hud.ansage(e.nr===0?"Der Sturm erwacht":"Neue Schutzzone","Auf der Karte wei\xDF umrandet")}m_sturmZieht(e){He("warnung"),this.hud.ansage("Der Sturm zieht sich zusammen","Lauf in die Schutzzone","sturm")}m_startMeldung(){this.phase="flug",this.hud.phase("flug")}m_aus(e){let t=this.leute.get(e.id);this.effekte.verschwinden(e.p),t&&this.leuteWeg(e.id),this.hud.aus(e),e.id===this.m.id&&(this.tot=!0,this.bauAus(),this.m.modus!=="duell"&&He("ende"))}m_sieg(e){this.sieger=e,this.phase="ende",this.siegzeit=0,this.bauAus(),e.ids.includes(this.m.id)&&He("sieg"),this.hud.sieg(e,e.ids.includes(this.m.id))}m_ergebnis(e){this.hud.ergebnis(e)}m_splitter(e){He("truhe"),He("punkte");let t=this.zentrum;this.effekte.wolke([t.x,t.y+1.1,t.z],24,{farbe:["#8fe0ff","#ffd878"],art:1,gr:.2,gr2:.03,t:.9,a:2,brems:2},3.4,1.5),this.hud.ansage(e.voll?"Alle Splitter beisammen":`Splitter ${e.n} von ${Yi.splitter}`,e.voll?"Bring sie zum Kronenbrunnen in Kronstadt":"Die blauen Lichts\xE4ulen zeigen weitere",e.voll?"krone":"")}m_krone(e){let t=e.id===this.m.id,n=!t&&ys[this.m.modus][1]>1&&e.team===(this.briefe.get(this.m.id)?.team??-1);He(t?"sieg":"warnung"),e.id?t?this.hud.ansage("Du tr\xE4gst die Sturmkrone","Alle sehen dich. Halte durch, bis der Sturm bricht","krone"):this.hud.ansage(e.frisch?"Die Sturmkrone ist geschmiedet":"Die Krone hat gewechselt",`${e.name} tr\xE4gt sie${n?". Besch\xFCtze die Krone":". Jag sie ab"}`,n?"gut2":"sturm"):this.hud.ansage("Die Krone liegt am Boden","Hol sie dir, die goldene S\xE4ule zeigt sie")}m_wieder(e){this.hud.wieder(e.in)}m_zurueck(e){this.tot=!1,this.lauf=!1,this.offen.length=0,this.k=Object.assign(ph(...e.p),{gier:e.gier,modus:"luft",gleiter:!0,boden:!1}),this.alt={x:e.p[0],y:e.p[1],z:e.p[2]},this.fehler.set(0,0,0),this.gier=e.gier,this.neig=-.35,this.hud.wieder(0),He("landung")}m_griff(e){let t=this.beute.get(e.b),n=this.leute.get(e.id);n?.figur&&t?.art[3]!=="_"&&(n.figur.greif=1),!(!t||!n)&&(this.beute.delete(e.b),t.g.children.slice(1).forEach(s=>{s.visible=!1}),this.flieger.push({g:t.g,x:t.x,y:t.y,z:t.z,f:e.id,t:0}))}m_duell(e){this.tot=!1,this.lauf=!1,this.offen.length=0,this.k=Object.assign(ph(...e.p),{gier:e.gier}),this.alt={x:e.p[0],y:e.p[1],z:e.p[2]},this.fehler.set(0,0,0),this.gier=e.gier,this.neig=0,this.bauAus(),this.hud.duell(e)}m_duellpunkt(e){this.hud.duellpunkt(e),He(e.gewonnen?"aus":"ende")}leuteWeg(e){this.leute.get(e)?.figur?.entfernen(),this.leute.delete(e)}m_bild(e){this.phase==="lobby"&&(this.phase="flug",this.hud.phase("flug"));for(let r of e.neu||[])this.briefe.set(r[0],{name:r[1],kos:{outfit:r[2],picke:r[3],gleiter:r[4],ruecken:r[5],schuhe:r[6],waffenlack:r[7]},team:r[8]});this.n=e.n,this.serverzeit===null||Math.abs(e.z-this.serverzeit)>1?this.serverzeit=e.z:this.serverzeit+=(e.z-this.serverzeit)*.1;let t=new Set;for(let r of e.l){let[a,o,l,c,h,u,f,d,g,_,m]=r;t.add(a);let p=this.leute.get(a);if(!p){let v=this.briefe.get(a);if(!v)continue;p={id:a,...v,puffer:[],x:o,y:l,z:c,gier:h,neig:u,hiebe:f>>12},this.leute.set(a,p)}p.puffer.push([e.z,o,l,c,h,u]),p.puffer.length>12&&p.puffer.shift(),Object.assign(p,{fl:f,halt:d,emote:g,wagen:_,stufe:m,gesehen:e.z});let y=f>>12&7;y!==(p.hiebe&7)&&(p.hiebe=y,p.figur&&(p.figur.hieb=0),He("schwung",a===this.m.id?null:p,22))}for(let[r,a]of this.leute)!t.has(r)&&e.z-a.gesehen>.8&&this.leuteWeg(r);let n=new Set;for(let r of e.w){let[a,o,l,c,h,u,f,d,g,_,m,p,y,v]=r;n.add(a);let x=this.wagen.get(a);x||(x={id:a,art:o,lack:m,puffer:[],g:Yd(m),x:l,y:c,z:h,gier:u,nx:f,nz:d,rad:0},this.wagen.set(a,x),this.szene.add(x.g)),x.puffer.push([e.z,l,c,h,u,f,d]),x.puffer.length>12&&x.puffer.shift(),Object.assign(x,{tempo:g,lenk:_,hp:p}),x.server={art:o,x:l,y:c,z:h,gier:u,nx:f,nz:d,tempo:g,lenk:_,quer:y,vy:v,hp:p,boden:!0}}for(let[r,a]of this.wagen)n.has(r)||(this.szene.remove(a.g),this.wagen.delete(r));for(let r of e.bp||[])this.beuteDazu(r);for(let r of e.bm||[]){let a=this.beute.get(r);a&&(this.szene.remove(a.g),this.beute.delete(r))}let s=new Set;for(let[r,a,o,l,c,h,u]of e.r||[]){s.add(r);let f=this.raketen.get(r);f||(f={g:new ve(wt.rakete,kn())},f.g.scale.setScalar(1.8),this.szene.add(f.g),this.raketen.set(r,f),f.g.position.set(a,o,l)),f.z=[a,o,l],f.d=[c,h,u],f.g.lookAt(a+c,o+h,l+u)}for(let[r,a]of this.raketen)s.has(r)||(this.szene.remove(a.g),this.raketen.delete(r));this.flug=e.f||null,e.st&&(this.sturm={x:e.st[0],z:e.st[1],r:e.st[2],x2:e.st[3],z2:e.st[4],r2:e.st[5],nr:e.st[6],zieht:e.st[7],rest:e.st[8],schaden:e.st[9]}),e.kj&&(this.jagd=e.kj),this.zu=e.zu,e.ich?this.abgleichen(e):this.ich=null}abgleichen(e){let t=e.ich,n=this.k,s=[n.x,n.y,n.z],r=this.flug?.[4],a=this.ich?.sitz;for(this.ich=t,[n.x,n.y,n.z,n.vx,n.vy,n.vz]=t.k,n.boden=!!t.k[6],n.duck=!!t.k[7],n.modus=t.k[8],n.gleiter=!!t.k[9],n.sprungalt=!!t.k[10],n.wasser=!!t.k[11],n.rutsch=t.k[12],n.rutschalt=!!t.k[13],n.klett=t.k[14]||0;this.offen.length&&this.offen[0].s<=e.s;)this.offen.shift();if(r){this.offen.length=0;return}if(t.sitz){let c=this.wagen.get(t.sitz[0]);if(!a&&c&&this.hud.meldetext(Xn[c.art].name),c&&t.sitz[1]===0){let h=c.sim?[c.sim.x,c.sim.y,c.sim.z]:null;c.sim={...c.server};for(let u of this.offen)Df(c.sim,u,this.raum,Gs);h&&(c.fx=(c.fx||0)+h[0]-c.sim.x,c.fy=(c.fy||0)+h[1]-c.sim.y,c.fz=(c.fz||0)+h[2]-c.sim.z,Math.hypot(c.fx,c.fz)>4&&(c.fx=c.fy=c.fz=0))}return}for(let c of this.wagen.values())c.sim=null;for(let c of this.offen)Lf(n,c,this.raum);let o=[s[0]-n.x,s[1]-n.y,s[2]-n.z],l=Math.hypot(...o);l>3?this.fehler.set(0,0,0):l>.001&&(this.fehler.x+=o[0],this.fehler.y+=o[1],this.fehler.z+=o[2],this.alt.x-=o[0],this.alt.y-=o[1],this.alt.z-=o[2])}beuteDazu([e,t,n,s,r,a,o]){if(this.beute.has(e))return;let l=new ht,c=t,h=new ve(wt[c]||wt.munitionskiste,kn()),u=xt[t],f=u?ii[a].farbe:_s[t]?t.startsWith("schild")?"#4ab0ff":"#6ade8a":null;if(h.scale.setScalar(u?1.5:1.35),h.position.y=u?.3:.1,h.rotation.set(0,e*2.4,u?.55:0),h.castShadow=!0,l.add(h),f){let d=new ve($d,Wd(f));a>=3&&d.scale.set(1.3,1.8,1.3);let g=new ve(RM,CM(f));g.position.y=.04,l.add(d,g)}l.position.set(n,s,r),this.szene.add(l),this.beute.set(e,{id:e,art:t,x:n,y:s,z:r,stufe:a,menge:o,g:l,o:h})}eingabenHoeren(){let e=this.buehne.r.domElement,t=s=>{this.tasten.has(s)||(this.tasten.add(s),this.taste(s))},n=s=>{this.tasten.delete(s),this.laeuft&&Nd("emote",s)&&this.hud.rad(!1)};addEventListener("keydown",s=>{!this.laeuft||this.hud.schreibt()||!document.querySelector("#reglerfenster").hidden||((bg().has(s.code)||s.code==="Slash")&&s.preventDefault(),s.repeat||t(s.code))}),addEventListener("keyup",s=>n(s.code)),addEventListener("blur",()=>this.tasten.clear()),e.addEventListener("mousedown",s=>{if(this.laeuft){if(s.button>2&&s.preventDefault(),document.pointerLockElement!==e){this.hud.offen()||this.fangen();return}if(this.tot){this.netz.sagen({a:"zuschauen",r:s.button===2?-1:1});return}t("Maus"+s.button)}}),addEventListener("mouseup",s=>{s.button>2&&this.laeuft&&s.preventDefault(),n("Maus"+s.button)}),addEventListener("auxclick",s=>{this.laeuft&&s.preventDefault()}),e.addEventListener("contextmenu",s=>s.preventDefault()),/Electron/.test(navigator.userAgent)||addEventListener("beforeunload",s=>{this.laeuft&&!this.hud.fertig&&s.preventDefault()}),addEventListener("mousemove",s=>{if(!this.laeuft||document.pointerLockElement!==e)return;if(this.hud.radOffen)return this.hud.radMaus(s.movementX,s.movementY);if(Math.abs(s.movementX)>900||Math.abs(s.movementY)>900)return;let r=Ye(),a=this.mausfaktor(r);this.gier-=s.movementX*a*r.sensX,this.neig=Math.max(-1.4,Math.min(1.4,this.neig-s.movementY*a*r.sensY*(r.umkehren?-1:1)))}),addEventListener("wheel",s=>{if(!this.laeuft||document.pointerLockElement!==e||this.tot||!this.ich)return;if(this.bau){this.bau=Bs[(Bs.indexOf(this.bau)+(s.deltaY>0?1:3))%4];return}let r=this.ich.slot;for(let a=0;a<6&&(r=(r+(s.deltaY>0?1:5))%6,!(r===0||this.ich.inv[r-1]));a++);this.netz.sagen({a:"slot",i:r})},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.laeuft&&!document.pointerLockElement&&(this.tasten.clear(),this.hud.geloest())})}mausfaktor(e){let t=Uh*(Math.tan(this.kamera.fov*Math.PI/360)/Math.tan(wf(e.blickfeld)*Math.PI/360));return this.umbau?Uh*e.sensUmbau:this.bau?Uh*e.sensBau:this.zoom>.3?t*(this.fernwaffe()?e.sensFern:e.sensZiel):Uh}fernwaffe(){return!!this.ich?.slot&&!!xt[this.ich.inv[this.ich.slot-1]?.[0]]?.fern}an(e){for(let t of Qi(e))if(this.tasten.has(t))return!0;return!1}async fangen(){let e=this.buehne.r.domElement;try{await e.requestPointerLock({unadjustedMovement:!0})}catch(t){t?.name==="NotSupportedError"&&await e.requestPointerLock()?.catch?.(()=>{})}}taste(e){let t=this.netz,n=s=>Nd(s,e);if(e==="Escape")return this.umbau?this.umbauAus(!0):this.hud.escape();if(n("karte"))return this.hud.karte();if(n("inventar"))return this.hud.inventar();if(this.hud.inventarOffen()){n("ablegen")&&this.hud.ablegen();return}if(!(this.tot||!this.ich||this.hud.sperrt())){if(n("emote"))return this.hud.rad(!0);if(n("autolauf")){this.lauf=!this.lauf;return}if((n("vor")||n("zurueck"))&&(this.lauf=!1),n("nutzen")){this.bauAus(),this.wunsch=.45,this.greifen();return}if(n("hacke")){this.bauAus(),t.sagen({a:"slot",i:0});return}for(let s=1;s<=5;s++)if(n("slot"+s)){this.bauAus(),t.sagen({a:"slot",i:s});return}if(!(this.k.modus!=="fuss"||this.ich.sitz)){if(this.umbau){if(n("bestaetigen")||n("bearbeiten"))return this.umbauFertig();if(n("zurueckbau"))return this.umbauLeeren();if(n("drehen")&&this.umbau.t.form==="rampe"){this.umbau.d=(this.umbau.d+1)%4,He("klick");return}}else if(n("bearbeiten")&&this.bearbeiten())return;if(n("fernrohr")&&this.zoom>.3&&this.fernwaffe()){this.nah2=!this.nah2,He("klick");return}if(n("modus")){this.umbauAus(),this.bau?this.bauAus():(this.bau="wand",He("klick"));return}for(let s of Bs)if(n(s)){this.umbauAus(),this.bau=s,He("klick");return}if(n("reparieren")){let s=this.blickteil();s&&t.sagen({a:"reparieren",id:s.id});return}this.bau&&(n("material")&&(this.baustoff=gs[(gs.indexOf(this.baustoff)+1)%3],He("klick")),n("drehen")&&(this.baudreh=(this.baudreh+1)%4,He("klick")),n("setzen")&&this.setzen())}}}bauAus(){this.bau=null,this.geist.visible=!1,this.umbauAus()}blickteil(){let e=this.kamera.position,t=qi(this.gier,this.neig),n=this.raum.strahl([e.x,e.y,e.z],t,9);return n.treffer&&n.treffer!=="boden"?n.treffer:null}umbauziel(){let e=this.kamera.position,t=[e.x,e.y,e.z],n=qi(this.gier,this.neig),s=this.leute.get(this.m.id)?.team,r=this.k,a=[...this.plan.values()].filter(c=>c.wer===s&&Math.hypot(c.x-r.x,c.z-r.z)<6.5&&Math.abs(c.y-r.y)<5.5),o=this.raum.vollstrahl(t,n,10,a);if(!o.treffer)return null;let l=this.raum.strahl(t,n,10);return l.treffer!=="boden"&&l.t<o.t-.35&&l.treffer!==o.treffer?null:o.treffer}bearbeiten(){let e=this.umbauziel();if(!e)return!1;let t=this.bau,n=Cf(e);return this.bauAus(),this.umbau={t:e,vorher:t,d:e.d,feld:-1,zug:null,weg:e.form==="rampe"?Rf(n):vs(n,Af[e.form])},this.raster=Cm(e.form),this.raster.position.set(e.x,e.y,e.z),this.szene.add(this.raster),He("klick"),!0}umbauAus(e=!1){if(this.umbau){e&&(this.bau=this.umbau.vorher),this.an("feuer")&&(this.halt=!0),this.umbau=null,this.raster.removeFromParent();for(let t of this.raster.children)t.geometry.dispose(),t.material.dispose();this.raster=null}}umbauLeeren(){this.umbau.weg=[],this.umbau.zug=null,He("klick")}umbauFertig(){let e=this.umbau,t=e.t.form,n=t==="rampe"?bm(e.weg):e.weg.reduce((s,r)=>s|1<<r,0);if(!Sm(t,n)){this.hud.ansage("So h\xE4lt das nicht",t==="wand"?"Alle \xFCbrigen Felder m\xFCssen sich ber\xFChren":"Mindestens ein Feld muss stehen bleiben");return}(n!==Cf(e.t)||e.d!==e.t.d)&&this.netz.sagen({a:"aendern",id:e.t.id,v:n,d:e.d}),this.umbauAus(!0)}umbauBild(){let e=this.umbau,t=e.t,n=t.form==="rampe";if(this.raum.teile.get(t.id)?.t!==t||Math.hypot(t.x-this.k.x,t.z-this.k.z)>6.8||this.k.modus!=="fuss"||this.ich?.sitz||this.tot)return this.umbauAus();this.raster.rotation.y=e.d*Math.PI/2,this.raster.updateMatrixWorld(!0),Xd.set(this.kamera.position,Nn.set(...qi(this.gier,this.neig))),Xd.far=12;let s=Xd.intersectObjects(this.raster.children,!1)[0]?.object.userData.feld??-1;if(this.an("feuer"))s>=0&&n?e.zug?Mm(e.weg,s)&&(e.weg.push(s),He("klick")):(e.zug=!0,e.weg=[s],He("klick")):s>=0&&(e.zug||=e.weg.includes(s)?"zu":"auf",e.weg.includes(s)===(e.zug==="zu")&&(e.weg=e.zug==="zu"?e.weg.filter(r=>r!==s):[...e.weg,s],He("klick")));else if(e.zug&&(e.zug=null,n&&e.weg.length<2&&(e.weg=[]),Ye().umbauLos))return this.umbauFertig();for(let r of this.raster.children){let a=r.userData.feld,o=e.weg.indexOf(a),l=r.material;n?(l.color.setHSL(.58-Math.max(0,o)*.07,1,o<0?.55:.62+o*.06),l.opacity=o<0?.34:.72):(l.color.set(o<0?3116543:15398655),l.opacity=o<0?.5:.16),a===s&&(l.opacity+=.22)}}setzen(){!this.bau||!this.baugut||(this.netz.sagen({a:"bau",f:this.bau,s:this.baustoff,d:this.baudreh}),this.bauuhr=.13)}eingabe(){let e=0;return this.hud.sperrt()||((this.an("vor")||this.lauf)&&(e|=1),this.an("zurueck")&&(e|=2),this.an("links")&&(e|=4),this.an("rechts")&&(e|=8),this.an("sprung")&&(e|=wr.sprung),this.an("ducken")&&(e|=wr.ducken),this.an("sprint")&&(e|=wr.sprint),this.halt&&!this.an("feuer")&&(this.halt=!1),!this.bau&&!this.umbau&&!this.halt&&(this.an("nachladen")&&(e|=wr.nachladen),this.an("feuer")&&(e|=wr.feuer),this.an("zielen")&&(e|=wr.zielen))),{s:++this.seq,t:e,gier:this.gier,neig:Math.max(-1.45,Math.min(1.45,this.neig+this.tritt))}}fest(){let e=this.eingabe(),t=this.k;if(this.stau.push([e.s,e.t,+e.gier.toFixed(4),+e.neig.toFixed(4)]),e.gier=+e.gier.toFixed(4),e.neig=+e.neig.toFixed(4),this.stau.length>=1&&(this.netz.sagen({a:"e",l:this.stau}),this.stau=[]),!this.ich||this.flug?.[4])return;if(this.offen.push(e),this.offen.length>90&&this.offen.shift(),this.alt={x:t.x,y:t.y,z:t.z},this.ich.sitz){let a=this.wagen.get(this.ich.sitz[0]);this.ich.sitz[1]===0&&a?.sim&&(a.altSim=[a.sim.x,a.sim.y,a.sim.z,a.sim.gier],Df(a.sim,e,this.raum,Gs)>12&&(this.wackeln=Math.max(this.wackeln||0,.5)));return}let n=t.boden,s=t.modus,r=Lf(t,e,this.raum);if(r>6&&s==="fuss"){He("schritt",null,90,this.untergrund(t));let a=this.leute.get(this.m.id)?.figur;a&&(a.stauch=Math.min(1,r/14))}t.gleiter!==this.gleitalt&&(this.gleitalt=t.gleiter,t.gleiter&&He("gleiter"))}untergrund(e){if(e.wasser||e.y<-.2&&this.raum.g.hoehe(e.x,e.z)!==-1e3)return"wasser";let t=this.raum.boden(e.x,e.z,e.y+.1);return t.teil?zt[t.teil.t].stoff==="holz"?"holz":"hart":this.insel.karte[(Math.floor(e.z+512)*1024+Math.floor(e.x+512))*4+3]>190?"hart":"gras"}schleife(e){if(!this.laeuft)return;for(this.zeit+=e,Yt.uZeit.value+=e,this.serverzeit!==null&&(this.serverzeit+=e),this.rest=Math.min(.2,this.rest+e);this.rest>=Gs;)this.rest-=Gs,this.phase!=="lobby"&&this.fest();this.tritt*=Math.exp(-e*6),this.wackeln=(this.wackeln||0)*Math.exp(-e*5),this.fehler.multiplyScalar(Math.exp(-e*12)),this.wagenBewegen(e),this.leuteBewegen(e),this.dingeBewegen(e),this.kameraFuehren(e),this.wunsch=Math.max(0,(this.wunsch||0)-e),this.griffuhr=Math.max(0,(this.griffuhr||0)-e),this.wunsch>0?this.greifen():!this.griffuhr&&this.an("nutzen")&&!this.ich?.sitz&&xt[this.greifbar()?.o?.art]===void 0&&this.greifbar()?.o?.menge&&this.greifen(),this.bau&&this.bauvorschau(e),this.umbau&&this.umbauBild();let n=this.zentrum;this.himmel.folgen(this.kamera,n,e),this.insel.bild(this.kamera,n,e);let s=this.sturm,r=!1;s&&this.phase!=="lobby"&&(this.insel.sturm(s.x,s.z,s.r),r=Math.hypot(n.x-s.x,n.z-s.z)>s.r&&!this.flug?.[4]),this.effekte.bild(this.kamera,e,this.himmel.w.regen>0,n);let a=Math.hypot(this.kamera.position.x-(s?.x||0),this.kamera.position.z-(s?.z||0))>(s?.r??999),o=this.himmel.w,l=a&&!this.flug?.[4]?.012:Math.max(o.nebel,.55/Ye().sicht)*(this.kamera.position.y>60?.35:1),c=1-Math.exp(-e*3);this.szene.fog.density+=(l-this.szene.fog.density)*c,this.szene.fog.color.lerp(zM.set(a&&!this.flug?.[4]?"#7a5fc8":o.horizont),c),Dr("sturm",s&&this.phase==="kampf"|this.phase==="flug"?Math.max(r?.35:0,.3*Math.max(0,1-Math.abs(Math.hypot(n.x-s.x,n.z-s.z)-s.r)/45)):0),Dr("regen",o.regen*.05),Dr("wind",this.k.modus==="luft"&&this.ich&&!this.flug?.[4]?this.k.gleiter?.12:.34:.02),o.regen&&Math.random()<e*.03&&He("donner"),vg(this.kamera.position,this.gier),this.hud.bild(this,e,r)}puffer(e,t){let n=e.length-1;for(;n>0&&e[n-1][0]>t;)n--;let s=e[n],r=e[Math.max(0,n-1)],a=s[0]>r[0]?Math.max(0,Math.min(1.35,(t-r[0])/(s[0]-r[0]))):1;return[r,s,a]}wagenBewegen(e){let t=this.serverzeit-.12,n=this.ich?.sitz;for(let r of this.wagen.values()){let a=r.x,o=r.z;if(r.sim&&n?.[0]===r.id){let g=r.sim,_=r.altSim||[g.x,g.y,g.z,g.gier],m=this.rest/Gs,p=Math.exp(-e*9);r.fx=(r.fx||0)*p,r.fy=(r.fy||0)*p,r.fz=(r.fz||0)*p,r.x=_[0]+(g.x-_[0])*m+r.fx,r.y=_[1]+(g.y-_[1])*m+r.fy,r.z=_[2]+(g.z-_[2])*m+r.fz,r.gier=Od(_[3],g.gier,m),r.nx=g.nx,r.nz=g.nz,r.lenk=g.lenk,r.tempo=g.tempo}else{r.altSim=null;let[g,_,m]=this.puffer(r.puffer,t);for(let[p,y]of[["x",1],["y",2],["z",3],["nx",5],["nz",6]])r[p]=g[y]+(_[y]-g[y])*m;r.gier=Od(g[4],_[4],m)}let l=r.g,c=Xn[r.art].schwebt,h=r.art==="dirtbike"||r.art==="quad";l.position.set(r.x,r.y+(c?Math.sin(this.zeit*2.4)*.05-.2:0),r.z),l.rotation.set(-r.nx,r.gier,r.nz+(h?1:c?1.2:-.35)*-r.lenk*Math.min(1,Math.abs(r.tempo)/16)*(h?.34:.12),"YXZ"),r.rad+=r.tempo*e/l.userData.radius,l.userData.raeder.forEach(g=>g.rotation.set(r.rad,g.position.z>0?r.lenk*.45:0,0));let u=Math.hypot(r.x-this.kamera.position.x,r.z-this.kamera.position.z),f=u>14+Ye().figuren*12;(f!==r.fern||l.userData.neu)&&(r.fern=f,l.userData.neu=!1,l.traverse(g=>{g.isMesh&&(g.geometry=Rr[g.userData.n+(f?"__f":"")]||Rr[g.userData.n])}));let d=Math.abs(r.tempo);!c&&d>7&&u<80&&Math.random()<e*d*1.2&&this.untergrund({x:r.x,y:r.y,z:r.z})!=="hart"&&this.effekte.teilchen(r.x-Math.sin(r.gier)*1.5,r.y+.25,r.z-Math.cos(r.gier)*1.5,(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,{farbe:"#b8a27a",gr:.5,gr2:1.7,t:.8,a:.35}),r.hp<Xn[r.art].hp*.35&&Math.random()<e*9&&this.effekte.teilchen(r.x+Math.sin(r.gier)*1.2,r.y+1,r.z+Math.cos(r.gier)*1.2,0,2,0,{farbe:"#3a3836",gr:.4,gr2:1.6,t:1.1,a:.6})}let s=n&&this.wagen.get(n[0]);Dr("motor",s?.1:0,s?1+Math.abs(s.tempo)%11/9+Math.abs(s.tempo)/30:1)}leuteBewegen(e){let t=this.serverzeit-.12,n=this.kamera.position,s=Ye().figuren,r=[];for(let o of this.leute.values()){let l=o.id===this.m.id,c=o.x,h=o.y,u=o.z,f=o.wagen&&this.wagen.get(o.wagen);if(l&&this.ich&&!f){let _=this.k,m=this.rest/Gs,p=this.fehler;o.x=this.alt.x+(_.x-this.alt.x)*m+p.x,o.y=this.alt.y+(_.y-this.alt.y)*m+p.y,o.z=this.alt.z+(_.z-this.alt.z)*m+p.z,o.gier=this.gier,o.neig=this.neig+this.tritt}else if(f){let _=Xn[f.art].sitz,m=l&&this.ich?.sitz?this.ich.sitz[1]:o.platz??0,p=_[0]*(m%2?-1:1),y=_[2]+(m>1?-.8:Xn[f.art].offen&&m?-.45:0);Nn.set(p,_[1],y).applyEuler(f.g.rotation).add(f.g.position),o.x=Nn.x,o.y=Nn.y,o.z=Nn.z,o.gier=f.gier,o.neig=0}else{let[_,m,p]=this.puffer(o.puffer,t);o.x=_[1]+(m[1]-_[1])*p,o.y=_[2]+(m[2]-_[2])*p,o.z=_[3]+(m[3]-_[3])*p,o.gier=Od(_[4],m[4],p),o.neig=_[5]+(m[5]-_[5])*p}if(Math.hypot(o.x-c,o.z-u)>20){o.vx=o.vy=o.vz=o.d=0,r.push(o);continue}let d=1-Math.exp(-e*14),g=1/Math.max(e,.004);o.vx=(o.vx||0)+(Math.max(-45,Math.min(45,(o.x-c)*g))-(o.vx||0))*d,o.vy=(o.vy||0)+(Math.max(-45,Math.min(45,(o.y-h)*g))-(o.vy||0))*d,o.vz=(o.vz||0)+(Math.max(-45,Math.min(45,(o.z-u)*g))-(o.vz||0))*d,o.d=Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z),r.push(o)}r.sort((o,l)=>o.d-l.d),this.liste=r;let a=Ye().sicht;r.forEach((o,l)=>{if(!o.figur){if(this.neueFiguren===this.zeit&&o.id!==this.m.id)return;this.neueFiguren=this.zeit,o.figur=new Da(o.kos),this.szene.add(o.figur.wurzel)}let c=o.figur,h=o.id===this.m.id,u=o.d>a;if(c.wurzel.visible=!u&&!(h&&this.zoom>.5&&this.ich?.slot&&xt[this.ich.inv[this.ich.slot-1]?.[0]]?.fern)&&!(h&&o.d<.75)&&!(o.wagen&&Zt[this.wagen.get(o.wagen)?.lack]?.zu),u)return;c.setzeStufe(s===0?o.d<26?1:2:o.d<[0,6,12,22][s]&&l<1+s*2?0:o.d<24+s*18?1:2),c.wurzel.position.set(o.x,o.y,o.z);let f=o.fl,d=o.wagen&&this.wagen.get(o.wagen),g=h&&this.ich?this.k:null;c.wurzel.rotation.set(0,d?0:o.gier,0),d&&c.wurzel.rotation.copy(d.g.rotation);let _=g?g.modus==="luft":f&16,m=g?g.gleiter:!!(f&32);c.gleiten(!!(_&&m&&!d));let p=o.d<45?1:o.d<110?2:4;if(o.warte=(o.warte||0)+e,o.nr=(o.nr||0)+1,o.nr%p)return;let y=g&&this.ich?this.ich.slot&&this.ich.inv[this.ich.slot-1]?.[0]||0:o.halt;c.bewegen(Math.min(.1,o.warte),{vx:d?0:o.vx,vz:d?0:o.vz,vy:o.vy,gier:o.gier,neig:o.neig,boden:g?g.boden:f&1,duck:g?g.duck:!!(f&2),sprint:!!(f&4),klettert:g?!!g.klett:!!(f&4096),rutscht:g?g.rutsch>.1:!!(f&2048),zielt:g?g.zielt:!!(f&8),modus:_?"luft":"fuss",gleiter:m,wasser:!!(f&64),laedt:!!(f&128),heilt:!!(f&256),schiesst:!!(f&512),halt:y||(o.bauhand?null:"hacke"),emote:o.emote||null,sitz:d?{art:d.art,platz:h&&this.ich?.sitz?this.ich.sitz[1]:0,lenk:d.lenk}:null}),o.warte=0;let v=Math.hypot(o.vx,o.vz),x=Math.floor(c.phase*2);x!==o.ph&&v>1.5&&!d&&!_&&(g?g.boden:f&1)&&!(f&2)&&o.d<32&&He("schritt",h?null:o,h?90:26,this.untergrund(o)),o.ph=x})}dingeBewegen(e){let t=this.zentrum||this.kamera.position,n=this.zeit;for(let r of this.beute.values()){let a=Math.hypot(r.x-t.x,r.z-t.z);if(r.g.visible=a<60,a<60){let o=r===this.ziel?.o;r.o.scale.setScalar((xt[r.art]?1.5:1.35)*(o?1.12+Math.sin(n*7)*.03:1)),xt[r.art]&&(r.o.position.y=.3+Math.sin(n*1.8+r.id)*.025,o&&(r.o.rotation.y+=e*1.6))}}this.kronenbild?.bild(this.jagd,this.leute,this.m.id,n,e,this.kamera.position,this.effekte),this.flieger=this.flieger.filter(r=>{r.t+=e/.24;let a=this.leute.get(r.f);return r.t>=1||!a?(this.szene.remove(r.g),!1):(r.g.position.set(r.x+(a.x-r.x)*r.t,r.y+(a.y+1.1-r.y)*r.t+Math.sin(r.t*Math.PI)*.35,r.z+(a.z-r.z)*r.t),r.g.scale.setScalar(1-r.t*.55),!0)});let s=99;for(let r of this.truhen.values()){let a=Math.hypot(r.x-t.x,r.y-t.y,r.z-t.z);r.g.visible=a<130,r.schein.visible=!r.auf&&a<60,r.auf&&r.w>-1.7&&(r.w=Math.max(-1.7,r.w-e*5),r.deckel.rotation.x=r.w),r.auf||(s=Math.min(s,a),a<25&&Math.random()<e*2.4&&this.effekte.teilchen(r.x+(Math.random()-.5),r.y+.5,r.z+(Math.random()-.5)*.6,0,.7,0,{farbe:r.edel?"#d8a0ff":"#ffe08a",art:1,gr:.11,gr2:.02,t:1.2,a:1.6}))}Dr("summen",s<16&&this.ich?.1*Math.pow(1-s/16,1.5):0);for(let r of this.raketen.values())r.g.position.lerp(Nn.set(...r.z),1-Math.exp(-e*16)),this.effekte.teilchen(r.g.position.x,r.g.position.y,r.g.position.z,0,.3,0,{farbe:Math.random()<.4?"#ffb050":"#8a8684",gr:.25,gr2:.9,t:.6,a:.6,art:0});if(this.schiff.visible=!!this.flug,this.flug){let[r,a,o,l]=this.flug;this.schiff.position.distanceTo(Nn.set(r,a,o))>40&&this.schiff.position.copy(Nn),this.schiff.position.lerp(Nn,1-Math.exp(-e*6)),this.schiff.rotation.set(Math.sin(n*.7)*.02,l,Math.sin(n*.5)*.03)}}get zentrum(){return this.flug?.[4]?this.schiff.position:this.leute.get(this.ich?this.m.id:this.sieger?.ids[0]??this.zu)||this.letztesZentrum||this.kamera.position}kameraFuehren(e){let t=this.kamera,n=Ye(),s=this.zentrum;this.letztesZentrum={x:s.x,y:s.y,z:s.z};let r=wf(n.blickfeld);if(this.phase==="lobby"){let a=this.zeit*.06;t.position.set(Math.cos(a)*190,85,Math.sin(a)*190),t.lookAt(0,8,0)}else if(this.phase==="ende"&&this.sieger&&this.leute.has(this.sieger.ids[0])){this.siegzeit+=e;let a=this.siegzeit*.35+(this.leute.get(this.sieger.ids[0]).gier||0),o=qd(this.raum,s,a,.18,4.2);t.position.lerp(Nn.set(...o),1-Math.exp(-e*5)),t.lookAt(s.x,s.y+1.1,s.z),r=50}else if(this.flug?.[4]){let a=qi(this.gier,Math.min(.2,this.neig));t.position.set(s.x-a[0]*24,s.y+7-a[1]*24,s.z-a[2]*24),t.lookAt(s.x,s.y+4,s.z)}else{let a=!this.ich,o=a?this.leute.get(this.zu):null,l=this.gier,c=this.neig+this.tritt*(a?0:1);if(a&&!o)return;let h=this.ich?.sitz&&this.wagen.get(this.ich.sitz[0])||o?.wagen&&this.wagen.get(o.wagen),u=this.ich?.slot?this.ich.inv[this.ich.slot-1]?.[0]:null,f=!a&&!this.bau&&!this.umbau&&this.k.zielt&&this.an("zielen")&&xt[u];this.zoom+=((f?1:0)-this.zoom)*(1-Math.exp(-e*13));let d={x:s.x,y:s.y,z:s.z,gier:l,neig:c,duck:a?!!(o.fl&2):this.k.duck};if(h){let g=qd(this.raum,{x:h.x,y:h.y+.6,z:h.z},l+Math.PI,-c+.16,Xn[h.art].r*2+4.6);t.position.set(...g),rl.set(h.x,h.y+1.5,h.z),t.lookAt(rl),r+=Math.min(14,Math.abs(h.tempo)*.4)}else{if(this.duckweich=(this.duckweich??0)+((d.duck?1:0)-(this.duckweich??0))*(1-Math.exp(-e*12)),a?o.fl&16:this.k.modus==="luft"){let m=qd(this.raum,{x:d.x,y:d.y+1.3,z:d.z},l+Math.PI,-c,6.5);t.position.set(...m)}else{d.duck=!1,d.y-=this.duckweich*.55;let m=kf(d,!1,this.raum),p=kf(d,!0,this.raum),y=this.zoom;Nn.set(m[0]+(p[0]-m[0])*y,m[1]+(p[1]-m[1])*y,m[2]+(p[2]-m[2])*y);let v=Nn.distanceTo(rl.set(d.x,d.y+1.75,d.z));this.kamweit=v<this.kamweit?v:this.kamweit+(v-this.kamweit)*(1-Math.exp(-e*6)),t.position.copy(rl).add(Nn.sub(rl).multiplyScalar(this.kamweit/Math.max(v,.01)))}let _=qi(l,c);t.lookAt(t.position.x+_[0],t.position.y+_[1],t.position.z+_[2])}this.k.sprint&&!a&&(r+=2.5),r-=this.zoom*(xt[u]?.fern?r-(this.nah2?8:16):r*.24)}if(this.wackeln>.01){let a=this.wackeln*.02;t.rotateX((Math.random()-.5)*a),t.rotateY((Math.random()-.5)*a),t.rotateZ((Math.random()-.5)*a)}Math.abs(t.fov-r)>.05&&(t.fov+=(r-t.fov)*(1-Math.exp(-e*12)),t.updateProjectionMatrix()),t.updateMatrixWorld()}bauvorschau(e){if(!this.ich||this.ich.sitz||this.k.modus!=="fuss")return this.bauAus();let t={...this.k,gier:+this.gier.toFixed(4),neig:+this.neig.toFixed(4)},n=zm(t,this.bau,this.baudreh,this.raum),s=this.geist,r=this.ich.mat[gs.indexOf(this.baustoff)]>=Ef[this.baustoff].kosten;this.baugut=Im(n,this.bau,this.raum,this.plan)&&r,s.geometry=Pn[`s_${this.bau}_${this.baustoff}`],s.position.set(n.x,n.y,n.z),s.rotation.y=n.d*Math.PI/2,s.scale.setScalar(1.004),s.material.color.set(this.baugut?3844351:16730690),s.visible=!this.plan.has(Wo(this.bau,n)),this.bauuhr=(this.bauuhr||0)-e,this.an("setzen")&&!this.halt&&this.bauuhr<=0&&this.setzen()}greifen(){let e=this.greifbar();e&&(this.wunsch=0,this.griffuhr=.28,this.netz.sagen({a:"nutzen",id:e.o?.id||0}))}greifbar(){if(!this.ich||this.ich.sitz||this.flug?.[4]||this.k.modus!=="fuss")return this.ich?.sitz?{text:"Aussteigen"}:null;let e=this.k,t=qi(this.gier,this.neig),n=this.kamera.position,s=null,r=9,a=(o,l,c,h=0)=>{let u=o.x-e.x,f=o.z-e.z,d=Math.hypot(u,o.y-e.y,f),g=o.x-n.x,_=o.y+.3-n.y,m=o.z-n.z,p=d*.3+2.2*(1-(g*t[0]+_*t[1]+m*t[2])/(Math.hypot(g,_,m)||1))*3+h;d<3.5+h&&p<r&&(r=p,s={text:l,stufe:c,o})};for(let o of this.beute.values())a(o,Na(o.art)+(o.menge>1?" \xD7"+o.menge:""),xt[o.art]?o.stufe:null);for(let o of this.truhen.values())o.auf||a(o,o.edel?"Edeltruhe \xF6ffnen":"Truhe \xF6ffnen",o.edel?3:4);for(let o of this.kapseln.values())o.voll&&a(o,"Dein Fahrzeug rufen",2,.8);if(!s)for(let o of this.wagen.values())a(o,"Einsteigen: "+Xn[o.art].name,null,Xn[o.art].r);return s}},Xd=new So,Nn=new P,rl=new P,zM=new ce;function qd(i,e,t,n,s){let r=Math.cos(n),a=[Math.sin(t)*r,Math.sin(n),Math.cos(t)*r],o=[e.x,e.y+.9,e.z],l=Math.max(.5,Math.min(s,i.strahl(o,a,s+.3,!1).t-.3));return[o[0]+a[0]*l,o[1]+a[1]*l,o[2]+a[2]*l]}var IM={krone:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',spielen:'<path d="M7 4l13 8-13 8z"/>',shop:'<path d="M4 9h16l-1 11H5zM8 9V7a4 4 0 018 0v2"/>',spind:'<path d="M8 4l4 3 4-3 5 4-3 4v8H6v-8L3 8z"/>',sammlung:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',ziel:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',statistik:'<path d="M5 20V11M12 20V4M19 20v-6"/>',regler:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',punkt:'<circle cx="12" cy="12" r="9"/><path d="M7.5 10l2 2L12 7.5l2.5 4.5 2-2-1 6h-7z"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',leute:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 010 6.500M18 14.500c2.5.8 3.5 2.8 3.5 5.5"/>',schaedel:'<path d="M12 3a8 8 0 00-5 14v3h10v-3a8 8 0 00-5-14z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M11 16h2"/>',uhr:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',herz:'<path d="M12 20S4 15 4 9a4 4 0 018-1.500A4 4 0 0120 9c0 6-8 11-8 11z"/>',schild:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',sturm:'<path d="M3 8h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 18h7"/>',haken:'<path d="M4 12l5 5L20 6"/>',kreuz:'<path d="M5 5l14 14M19 5L5 19"/>',schloss:'<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 018 0v3"/>',zurueck:'<path d="M15 5l-7 7 7 7"/>',platte:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',drehen:'<path d="M20 12a8 8 0 11-2.5-5.800M20 3v4h-4"/>',wand:'<path d="M4 4h16v16H4zM4 9h16M4 15h16M9 4v5M15 9v6M9 15v5"/>',boden:'<path d="M2 14l10-5 10 5-10 5z"/>',rampe:'<path d="M3 19h18V6z"/>',dach:'<path d="M3 18L12 6l9 12z"/>'},$t=(i,e="")=>`<svg class="z ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IM[i]||""}</svg>`,Et=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),gn=i=>Math.round(i).toLocaleString("de-DE");var Ue=(i,e=document)=>e.querySelector(i),Eg=Object.keys($o),PM={wand:"Wand",boden:"Boden",rampe:"Rampe",dach:"Dach"},Hh=class{constructor(e,t){this.netz=e,this.wege=t,this.w=Ue("#hud"),this.alt={}}start(e,t){this.s=e,this.m=t,this.alt={},this.fertig=null,this.radOffen=!1,this.w.innerHTML=`
      <div id="kompass"><div class="band"></div><i></i></div>
      <div id="oben-rechts"><div id="mini"><canvas width="230" height="230"></canvas><b id="ortsname"></b></div>
        <div class="stand"><span id="h-sturm">${$t("sturm")}<b></b></span><span>${$t("leute")}<b id="h-lebend"></b></span><span>${$t("schaedel")}<b id="h-aus">0</b></span></div></div>
      <div id="meldungen" aria-live="polite"></div>
      <div id="kreuz"><i></i><i></i><i></i><i></i><u></u></div><div id="treffer"><i></i><i></i><i></i><i></i></div><div id="fernrohr"></div>
      <div id="zahlen"></div><div id="richtungen"></div>
      <div id="ansage"><b></b><span></span></div><div id="punktzeilen"></div><div id="ernte"></div>
      <div id="griff"><kbd>${an("nutzen")}</kbd><img alt=""><div><b></b><small></small></div></div><div id="duell" hidden></div><div id="jagd" hidden></div><div id="ziele"></div><div id="rueckkehr" hidden><small>Ausgeschaltet</small><b></b><span></span></div><div id="teilleben"><i></i></div>
      <div id="fortschritt"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="17" class="v"/></svg><b></b></div>
      <div id="leben"><div class="balken schild">${$t("schild")}<div><i></i></div><b></b></div><div class="balken herz">${$t("herz")}<div><i></i></div><b></b></div></div>
      <div id="rechts"><div id="stoffe">${gs.map(n=>`<span data-s="${n}"><img src="bilder/mat_${n}.webp" alt="">\u200B<b>0</b></span>`).join("")}</div>
        <div id="munition"><b></b><span></span></div>
        <div id="baum">${Bs.map(n=>`<span data-f="${n}"><kbd>${an(n)}</kbd>${$t(n)}<em>${PM[n]}</em></span>`).join("")}</div>
        <div id="slots">${[0,1,2,3,4,5].map(n=>`<span data-i="${n}"><kbd>${an(n?"slot"+n:"hacke")}</kbd><img alt=""><b></b></span>`).join("")}</div>
        <div id="tipp"></div></div>
      <div id="tacho"><b></b><small>km/h</small><div><i></i></div></div>
      <div id="sturmrand"></div><div id="schadenrand"></div>
      <div id="wartet"><h2>${Et(t.modus==="uebung"?"\xDCbungsinsel":"Gleich geht es los")}</h2><p></p></div>
      <div id="grosskarte" hidden><canvas width="900" height="900"></canvas><p>Mit <kbd>${an("karte")}</kbd> schlie\xDFen</p></div>
      <div id="emoterad" hidden></div><div id="taschen" hidden></div><div id="pause" hidden></div><div id="ergebnis" hidden></div>
      <div id="zuschauer" hidden><small>Du schaust zu bei</small><b></b><span>Mausklick wechselt die Person</span><button data-t="raus">Zum Men\xFC</button></div>
      <div id="fps"></div>`,this.zusehen=!1,this.rueck=0,this.w.hidden=!1,this.w.dataset.phase="lobby",this.w.dataset.waffe="",this.kartenbild=e.insel.kartenbild(1024),this.w.onclick=n=>{let s=n.target.closest("[data-t]")?.dataset.t;s&&(He("klick"),this.gezogen||this.knopf(s,n.target.closest("[data-t]")))}}ende(){this.w.hidden=!0,this.w.innerHTML="",this.s=null}schreibt(){return/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&document.activeElement.type!=="range"}offen(){return["#pause","#ergebnis","#taschen"].some(e=>Ue(e,this.w)&&!Ue(e,this.w).hidden)}sperrt(){return this.offen()}phase(e){this.w.dataset.phase=e}warten(e){let t=Ue("#wartet p",this.w);t&&(t.textContent=e.rest>.4?`Start in ${Math.ceil(e.rest)} Sekunden \xB7 ${e.dabei} dabei, ${this.m.modus==="duell"?"sonst springt ein Bot ein":`Bots f\xFCllen auf ${e.plaetze} auf`}`:"Das Luftschiff legt ab")}geloest(){!this.fertig&&!this.offen()&&Ue("#grosskarte",this.w)?.hidden?this.pause(!0):this.offen()||this.pause(!0)}escape(){Ue("#pause",this.w).hidden?Ue("#taschen",this.w).hidden?this.pause(!0):this.inventar():this.pause(!1)}pause(e){let t=Ue("#pause",this.w);this.fertig||(t.hidden=!e,e?(t.innerHTML=`<div class="tafel"><h2>Pause</h2><p>Das Match l\xE4uft weiter.</p><button class="gross" data-t="weiter">Weiterspielen</button><button data-t="regler">Einstellungen</button><button data-t="raus">Match verlassen</button>
        <dl>${il.flatMap(([,n])=>n).map(([n,s])=>`<dt>${Et(Qi(n).map(sl).join(" / "))}</dt><dd>${s}</dd>`).join("")}</dl></div>`,document.pointerLockElement&&document.exitPointerLock()):this.s.fangen())}knopf(e,t){if(e==="weiter"&&this.pause(!1),e==="raus"&&this.netz.sagen({a:"verlassen"}),e==="regler"&&this.wege.regler(),e==="nochmal"&&(this.wege.nochmal=!0,this.netz.sagen({a:"verlassen"})),e==="zusehen"&&(Ue("#ergebnis",this.w).hidden=!0,this.zusehen=!0,this.s.fangen()),e==="fach"){let n=+t.dataset.i;this.fach=this.fach===n?void 0:n,this.taschenBild()}e==="ablegen"&&this.ablegen()}inventarOffen(){let e=Ue("#taschen",this.w);return!!e&&!e.hidden}ablegen(){let e=this.ueber??this.fach;e===void 0||!this.s.ich?.inv[e]||(this.netz.sagen({a:"weg",i:e}),He("nehmen"),this.fach=void 0)}inventar(){let e=Ue("#taschen",this.w);this.s.ich&&(e.hidden=!e.hidden,this.fach=void 0,e.hidden?this.s.fangen():(document.exitPointerLock(),this.taschenBild()),e.onpointerdown=t=>{let n=t.target.closest("[data-i]"),s=n&&+n.dataset.i;if(!n||!this.s.ich.inv[s])return;let r=t.clientX,a=t.clientY,o=null,l=h=>{!o&&Math.hypot(h.clientX-r,h.clientY-a)>6&&(o=n.querySelector("img").cloneNode(),o.className="schleppt",e.append(o)),o&&(o.style.left=h.clientX+"px",o.style.top=h.clientY+"px")},c=h=>{if(removeEventListener("pointermove",l),removeEventListener("pointerup",c),!o)return;o.remove(),this.gezogen=!0,setTimeout(()=>{this.gezogen=!1},30);let u=document.elementFromPoint(h.clientX,h.clientY),f=u?.closest("[data-i]");f&&+f.dataset.i!==s?this.netz.sagen({a:"tausch",x:s,y:+f.dataset.i}):u?.closest(".tafel")||this.netz.sagen({a:"weg",i:s}),this.fach=void 0};addEventListener("pointermove",l),addEventListener("pointerup",c)},e.onpointerover=t=>{let n=t.target.closest("[data-i]");this.ueber=n?+n.dataset.i:void 0},this.ueber=void 0)}taschenBild(){let e=this.s.ich;if(!e)return;let t=e.inv[this.fach??(e.slot?e.slot-1:0)],n=t&&xt[t[0]];Ue("#taschen",this.w).innerHTML=`<div class="tafel"><h3>Ressourcen</h3><ul>${gs.map((s,r)=>`<li><img src="bilder/mat_${s}.webp" alt=""><b>${e.mat[r]}</b></li>`).join("")}${Eg.map((s,r)=>`<li title="${$o[s][0]}"><img src="bilder/mun_${s}.webp" alt=""><b>${e.mun[r]}</b></li>`).join("")}</ul>
      <div class="einzel">${t?`<h2 style="color:${n?ii[t[1]].farbe:"#fff"}">${Et(Na(t[0]))}</h2><small>${n?`${ii[t[1]].name} \xB7 Schaden ${Math.round(n.schaden*(n.kugeln||1)*(1+t[1]*.06))} \xB7 Magazin ${n.magazin} \xB7 ${(1/n.takt).toFixed(1).replace(".",",")} Schuss je Sekunde`:`Heilt in ${_s[t[0]]?.zeit} Sekunden`}</small>`:"<h2>Leeres Fach</h2><small>Hebe drau\xDFen eine Waffe auf</small>"}</div>
      <div class="faecher">${e.inv.map((s,r)=>`<button data-t="fach" data-i="${r}" class="${this.fach===r?"an":""}" style="--s:${s&&xt[s[0]]?ii[s[1]].farbe:"#4a5a80"}"><kbd>${an("slot"+(r+1))}</kbd>${s?`<img src="bilder/${s[0]}.webp" alt="${Et(Na(s[0]))}" draggable="false"><b>${xt[s[0]]?s[2]:"\xD7"+s[2]}</b>`:""}</button>`).join("")}</div>
      <p>Ziehen tauscht die F\xE4cher. Nach drau\xDFen ziehen oder <kbd>${an("ablegen")}</kbd> l\xE4sst den Gegenstand fallen. <kbd>${an("inventar")}</kbd> schlie\xDFt.</p></div>`}rad(e){let t=Ue("#emoterad",this.w);if(!(!t||this.fertig)){if(e){this.radOffen=!0,this.radx=this.rady=0,this.radwahl=-1;let n=this.wege.konto().ausruestung.emotes;t.innerHTML=n.map((s,r)=>{let a=r/6*Math.PI*2-Math.PI/2;return`<span style="left:${50+Math.cos(a)*36}%;top:${50+Math.sin(a)*36}%">${s?`<img src="bilder/${s}.webp" alt=""><b>${Et(Zt[s].name)}</b>`:"<b>leer</b>"}</span>`}).join(""),t.hidden=!1}else if(this.radOffen){this.radOffen=!1,t.hidden=!0;let n=this.wege.konto().ausruestung.emotes[this.radwahl];n&&this.netz.sagen({a:"emote",id:n})}}}radMaus(e,t){this.radx=Math.max(-120,Math.min(120,this.radx+e)),this.rady=Math.max(-120,Math.min(120,this.rady+t)),Math.hypot(this.radx,this.rady)>28&&(this.radwahl=(Math.round((Math.atan2(this.rady,this.radx)+Math.PI/2)/(Math.PI/3))+6)%6),[...Ue("#emoterad",this.w).children].forEach((n,s)=>n.classList.toggle("an",s===this.radwahl))}karte(){let e=Ue("#grosskarte",this.w);e.hidden=!e.hidden,e.hidden||this.karteMalen(Ue("canvas",e),0,0,this.umkreis(),!0)}umkreis(){return this.s.welt.art==="arena"?80:tt}karteMalen(e,t,n,s,r){let a=e.getContext("2d"),o=e.width,l=o/(s*2),c=1024/(tt*2),h=this.s,u=(y,v)=>[(y-t)*l+o/2,(v-n)*l+o/2];a.setTransform(1,0,0,1,0,0),a.fillStyle="#17607f",a.fillRect(0,0,o,o),a.drawImage(this.kartenbild,(t-s+tt)*c,(n-s+tt)*c,s*2*c,s*2*c,0,0,o,o);let f=h.sturm;if(f&&h.phase!=="lobby"&&!["uebung","duell"].includes(this.m.modus)){let[y,v]=u(f.x,f.z),[x,b]=u(f.x2,f.z2);a.fillStyle="rgba(88,44,190,.34)",a.beginPath(),a.rect(0,0,o,o),a.moveTo(y+Math.max(0,f.r*l),v),a.arc(y,v,Math.max(0,f.r*l),0,7,!0),a.fill(),a.lineWidth=r?3:2,a.strokeStyle="#b79bff",a.beginPath(),a.arc(y,v,Math.max(0,f.r*l),0,7),a.stroke(),a.strokeStyle="#fff",a.beginPath(),a.arc(x,b,Math.max(0,f.r2*l),0,7),a.stroke();let M=h.zentrum;Math.hypot(M.x-f.x2,M.z-f.z2)>f.r2&&(a.setLineDash([6,5]),a.beginPath(),a.moveTo(...u(M.x,M.z)),a.lineTo(x,b),a.stroke(),a.setLineDash([]))}if(h.flug){let y=h.flug[3],[v,x]=u(h.flug[0],h.flug[2]);a.strokeStyle="#ffd24a",a.lineWidth=3,a.setLineDash([9,7]),a.beginPath(),a.moveTo(v,x),a.lineTo(v+Math.sin(y)*2e3,x+Math.cos(y)*2e3),a.stroke(),a.setLineDash([]),a.fillStyle="#ffd24a",a.beginPath(),a.arc(v,x,6,0,7),a.fill()}for(let y of h.kapseln.values())if(y.voll){let[v,x]=u(y.x,y.z);a.fillStyle="#59e0ff",a.fillRect(v-3,x-3,6,6)}let d=h.leute.get(this.m.id),g=d?.team??h.briefe.get(this.m.id)?.team;if(h.jagd&&this.jagdKarte(a,u,r),ys[this.m.modus][1]>1){for(let y of h.leute.values())if(y.team===g&&y.id!==this.m.id){let[v,x]=u(y.x,y.z);a.fillStyle="#7dff9a",a.beginPath(),a.arc(v,x,r?7:5,0,7),a.fill()}}if(r){a.font="600 19px Bahnschrift, sans-serif",a.textAlign="center",a.lineWidth=5,a.strokeStyle="rgba(10,18,36,.85)";let y=new Set(Er.slice(0,mh(this.wege.konto()?.stat.splitter)).map(v=>v.id));for(let v of h.welt.orte)if(!v.geheim){let[x,b]=u(v.x,v.z);a.fillStyle=y.has(v.id)?"#ffd24a":"#fff",a.strokeText(v.name,x,b),a.fillText(v.name,x,b)}}let _=h.zentrum,[m,p]=u(_.x,_.z);a.save(),a.translate(m,p),a.rotate(Math.PI-h.gier),a.fillStyle="#fff",a.strokeStyle="#0c1630",a.lineWidth=2,a.beginPath(),a.moveTo(0,-11),a.lineTo(8,8),a.lineTo(0,4),a.lineTo(-8,8),a.closePath(),a.fill(),a.stroke(),a.restore()}text(e,t){if(this.alt[e]!==t){this.alt[e]=t;let n=Ue(e,this.w);n&&(n.textContent=t)}}stil(e,t,n){let s=e+t;if(this.alt[s]!==n){this.alt[s]=n;let r=Ue(e,this.w);r&&r.style.setProperty(t,n)}}bild(e,t,n){this.uhr=(this.uhr||0)-t,this.fpsz=(this.fpsz||60)*.95+1/Math.max(t,.001)*.05,this.streu=Math.max(0,(this.streu||0)-t*3.4);let s=e.ich,r=e.sturm;if(e.phase==="flug"&&!e.flug?.[4]&&e.k.modus==="fuss"&&s&&(e.phase="kampf",this.phase("kampf")),this.kompass(e.gier),this.zahlenBewegen(t,e.kamera),this.stil("#sturmrand","opacity",n?"1":"0"),this.schaden=Math.max(0,(this.schaden||0)-t*1.8),this.stil("#schadenrand","opacity",this.schaden.toFixed(2)),this.w.classList.toggle("schiff",!!e.flug?.[4]),this.w.classList.toggle("tot",!s),s){let y=s.slot?s.inv[s.slot-1]:null,v=y&&xt[y[0]],x=v?.fern&&e.zoom>.6;this.w.classList.toggle("fern",!!x);let b=Math.hypot(e.k.vx,e.k.vz),M=v?v.streu*380*(1-e.zoom*.45)+b*1.2+(e.k.boden?0:9)+this.streu*26:5;this.stil("#kreuz","--sp",Math.min(46,M).toFixed(1)+"px"),this.stil("#kreuz","display",e.k.modus==="fuss"&&!s.sitz&&!x&&e.phase!=="ende"?"block":"none");let T=s.la?["L\xE4dt nach",s.la]:s.he?[_s[y?.[0]]?.name||"",s.he]:null,R=Ue("#fortschritt",this.w);R.style.display=T?"block":"none",T&&(Ue(".v",R).style.strokeDashoffset=107*(1-T[1]),this.text("#fortschritt b",T[0]))}else this.stil("#kreuz","display","none"),this.w.classList.remove("fern"),Ue("#fortschritt",this.w).style.display="none";if(e.jagd&&this.zieleBewegen(e),this.rueck>0&&(this.rueck-=t,this.text("#rueckkehr b",String(Math.max(1,Math.ceil(this.rueck))))),this.uhr>0)return;this.uhr=.1,e.jagd&&this.jagdBild(e),this.text("#h-lebend",String(e.n||"")),r&&this.text("#h-sturm b",r.nr<0||r.rest>990||["uebung","duell"].includes(this.m.modus)||e.jagd&&r.nr>2?"\u2013":`${Math.floor(r.rest/60)}:${String(Math.floor(r.rest%60)).padStart(2,"0")}`),Ue("#h-sturm",this.w).classList.toggle("zieht",!!r?.zieht);let a=e.zentrum;this.karteMalen(Ue("#mini canvas",this.w),a.x,a.z,e.k.modus==="luft"||e.flug?.[4]?260:e.welt.art==="arena"?52:95,!1),Ue("#grosskarte",this.w).hidden||this.karteMalen(Ue("#grosskarte canvas",this.w),0,0,this.umkreis(),!0);let o=xm(a.x,a.y,a.z,e.welt.orte);this.text("#ortsname",o?.name||""),o&&e.k.modus==="fuss"&&s&&this.ort!==o.id&&(this.ort=o.id,this.ansage(o.name,o.geheim?"Geheimer Ort entdeckt":"")),this.stil("#fps","display",Ye().fps?"block":"none"),Ye().fps&&this.text("#fps",`${Math.round(this.fpsz)} FPS \xB7 ${gn(e.buehne.r.info.render.triangles/1e3)}k Dreiecke`);let l=Ue("#zuschauer",this.w);if(l.hidden=!!s||!this.zusehen||e.phase==="ende",!s){this.text("#zuschauer b",e.briefe.get(e.zu)?.name||"");return}if(this.text(".schild b",String(s.sch)),this.text(".herz b",String(s.l)),this.stil(".schild i","width",s.sch+"%"),this.stil(".herz i","width",s.l+"%"),this.w.classList.toggle("schwach",s.l<30),this.text("#h-aus",String(s.aus)),gs.forEach((y,v)=>{this.text(`[data-s=${y}] b`,String(s.mat[v]))}),this.w.classList.toggle("baut",!!e.bau),e.bau){for(let y of this.w.querySelectorAll("#baum span"))y.classList.toggle("an",y.dataset.f===e.bau);for(let y of this.w.querySelectorAll("#stoffe span"))y.classList.toggle("an",y.dataset.s===e.baustoff)}this.text("#tipp",e.umbau?`${e.umbau.t.form==="rampe"?`Mit ${an("feuer")} den Weg nach oben ziehen \xB7 ${an("drehen")} dreht`:`Mit ${an("feuer")} Felder \xF6ffnen`} \xB7 ${an("bestaetigen")} best\xE4tigt \xB7 ${an("zurueckbau")} setzt zur\xFCck`:e.bau?`${an("setzen")} setzt \xB7 ${an("drehen")} dreht \xB7 ${an("material")} Material \xB7 ${an("bearbeiten")} bearbeitet \xB7 ${an("modus")} beendet`:e.flug?.[4]?"Leertaste: Abspringen":e.k.modus==="luft"?e.k.gleiter?"Umsehen und mit W zum Ziel steuern":"Leertaste \xF6ffnet den Gleiter":s.sitz?"Leertaste bremst \xB7 Umschalt beschleunigt \xB7 "+an("nutzen")+" steigt aus":"");let c=JSON.stringify([s.slot,s.inv]);if(c!==this.invalt){this.invalt=c;for(let y of this.w.querySelectorAll("#slots span")){let v=+y.dataset.i,x=v?s.inv[v-1]:["hacke"],b=Ue("img",y);y.classList.toggle("an",v===s.slot);let M=v?x?`bilder/${x[0]}.webp`:"":`bilder/${this.wege.konto().ausruestung.picke}.webp`;b.style.visibility=M?"visible":"hidden",M&&b.getAttribute("src")!==M&&(b.src=M),y.style.setProperty("--s",v&&x?xt[x[0]]?ii[x[1]].farbe:"#3f8fe8":"#4a5a80"),Ue("b",y).textContent=v&&x?xt[x[0]]?x[2]:"\xD7"+x[2]:""}Ue("#taschen",this.w).hidden||this.taschenBild()}let h=s.slot?s.inv[s.slot-1]:null,u=h&&xt[h[0]];this.text("#munition b",u?String(h[2]):""),this.text("#munition span",u?String(s.mun[Eg.indexOf(u.mun)]):"");let f=e.ziel=e.greifbar(),d=Ue("#griff",this.w);if(d.style.display=f&&!e.bau&&!e.umbau?"flex":"none",f){let y=f.o&&xt[f.o.art],v=y&&!s.inv.includes(null),x=f.o?.art&&f.stufe!==void 0&&!f.o.puffer?`bilder/${f.o.art}.webp`:"";this.text("#griff b",f.text),this.text("#griff small",y?ii[f.stufe].name+(v?" \xB7 tauscht gegen "+Na((s.inv[(s.slot||1)-1]||["Waffe"])[0]):" \xB7 Aufheben"):f.o?.art&&!f.o.puffer?"Aufheben":"");let b=Ue("img",d);b.style.display=x?"":"none",x&&b.getAttribute("src")!==x&&(b.src=x),d.style.setProperty("--s",f.stufe!=null?ii[f.stufe].farbe:"#7f93bd")}let g=s.sitz&&e.wagen.get(s.sitz[0]);this.stil("#tacho","display",g?"block":"none"),g&&(this.text("#tacho b",String(Math.round(Math.abs(g.tempo)*3.6))),this.stil("#tacho i","width",100*Math.max(0,g.hp)/Xn[g.art].hp+"%"));let _=e.zuletztTeil,m=_&&e.zeit-_.zeit<2.5?e.raum.teile.get(_.id)?.t:null,p=Ue("#teilleben",this.w);p.style.display=m?"block":"none",m&&(ri.set(m.x,m.y+1.5,m.z).project(e.kamera),p.style.left=(ri.x*.5+.5)*100+"%",p.style.top=(-ri.y*.5+.5)*100+"%",ri.z>1&&(p.style.display="none"),_.max=Math.max(_.max||0,m.hp,150),Ue("i",p).style.width=100*m.hp/_.max+"%")}teil(){}kompass(e){let t=Ue("#kompass .band",this.w),n=((180-e*180/Math.PI)%360+360)%360;t.childElementCount||(t.innerHTML=Array.from({length:73},(s,r)=>{let a=((r-12)*15+720)%360;return`<span>${{0:"N",45:"NO",90:"O",135:"SO",180:"S",225:"SW",270:"W",315:"NW"}[a]||(a%45?a:"")}</span>`}).slice(0,49).join("")),t.style.transform=`translateX(${-(n/15+12)*44+220-22}px)`}wieder(e){let t=Ue("#rueckkehr",this.w);t.hidden=!e||!!this.fertig,this.rueck=e,this.text("#rueckkehr span","Du fliegst gleich wieder ein. Deine Splitter liegen am Boden.")}jagdKarte(e,t,n){let s=this.s.jagd,r=(o,l,c,h)=>{e.fillStyle=c,e.strokeStyle="#0c1630",e.lineWidth=2,e.beginPath(),e.moveTo(o,l-h),e.lineTo(o+h*.75,l),e.lineTo(o,l+h),e.lineTo(o-h*.75,l),e.closePath(),e.fill(),e.stroke()},a=n?13:9;for(let[,o,,l]of s.s)r(...t(o,l),"#6fd2ff",a);!s.k&&s.n>=Yi.splitter&&r(...t(0,0),"#ffd24a",a*1.5),s.k&&r(...t(s.k[1],s.k[3]),s.k[0]&&!s.k[5]?"#ff6a5c":"#ffd24a",a*1.5)}zeitform(e){return`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`}jagdBild(e){let t=e.jagd,n=Ue("#jagd",this.w),s=t.k,r=s&&s[5],a=s&&s[0]?e.briefe.get(s[0])?.name:"",o=ys[this.m.modus][1]>1;n.hidden=e.phase==="flug"&&!!e.flug?.[4];let l=s?s[0]===this.m.id?s[4]?"Zu Fu\xDF weiter, sonst z\xE4hlt die Zeit nicht":"Halte die Krone":r?"Besch\xFCtze die Krone":s[0]?`${a||"Jemand"} tr\xE4gt die Krone`:"Die Krone liegt am Boden":t.f>0?"Die Krone wird geschmiedet":t.n>=Yi.splitter?"Zum Kronenbrunnen in Kronstadt":"Sammle drei Kronensplitter",c=`<div class="kopfzeile"><b>${Et(l)}</b><small>${this.zeitform(t.r)}</small></div>`+(s?`<div class="zeile ${r?"an":""}"><span>${o?"Dein Team":"Du"}</span><div class="strich"><i style="width:${Math.min(100,100*t.z/Yi.halten)}%"></i></div><b>${Math.floor(t.z)} / ${Yi.halten} s</b></div>${t.gn?`<div class="zeile er"><span>${Et(t.gn)}</span><div class="strich"><i style="width:${Math.min(100,100*t.g/Yi.halten)}%"></i></div><b>${Math.floor(t.g)} s</b></div>`:""}`:`<div class="splitter">${Array.from({length:Yi.splitter},(h,u)=>`<i class="${u<t.n?"da":""}"></i>`).join("")}</div>${t.f>0?`<div class="strich"><i style="width:${t.f*100}%"></i></div>`:""}`);c!==this.jagdalt&&(this.jagdalt=c,n.innerHTML=c)}zieleBewegen(e){let t=e.jagd,n=Ue("#ziele",this.w),s=e.zentrum,r=[];if(e.ich&&e.phase!=="ende"&&!e.flug?.[4])if(t.k){if(t.k[0]!==this.m.id){let a=t.k[0]&&e.leute.get(t.k[0]);r.push([a?a.x:t.k[1],(a?a.y:t.k[2])+3,a?a.z:t.k[3],t.k[0]&&!t.k[5]?"jagen":"gold","krone"])}}else if(t.n>=Yi.splitter)r.push([0,e.welt.g.hoehe(0,0)+5.6,0,"gold","krone"]);else for(let a of[...t.s].sort((o,l)=>Math.hypot(o[1]-s.x,o[3]-s.z)-Math.hypot(l[1]-s.x,l[3]-s.z)).slice(0,3))r.push([a[1],a[2]+2.1,a[3],"blau","punkt"]);for(;n.childElementCount<r.length;)n.append(document.createElement("span"));[...n.children].forEach((a,o)=>{let l=r[o];if(a.hidden=!l,!l)return;ri.set(l[0],l[1],l[2]).project(e.kamera);let c=ri.z>1,h=c?-ri.x:ri.x,u=c?-.8:ri.y;c&&Math.abs(h)<.9&&(h=h<0?-.93:.93),h=Math.max(-.93,Math.min(.93,h)),u=Math.max(-.35,Math.min(.74,u)),a.style.transform=`translate(${((h*.5+.5)*innerWidth).toFixed(1)}px,${((-u*.5+.5)*innerHeight).toFixed(1)}px) translate(-50%,-50%)`;let f=`${l[3]}|${Math.round(Math.hypot(l[0]-s.x,l[2]-s.z))} m`;a.dataset.t!==f&&(a.dataset.t=f,a.className=l[3],a.innerHTML=`${l[4]==="krone"?$t("krone"):"<i></i>"}<b>${f.split("|")[1]}</b>`)})}duell(e){let t=Ue("#duell",this.w);t.hidden=!1,this.zusehen=!1,t.innerHTML=`<span class="du"><b>${e.ich}</b>Du</span><small>Runde ${e.nr}<br>bis ${e.ziel} Siege</small><span class="er"><b>${e.er}</b>Gegner</span>`,this.ansage("Runde "+e.nr,`Kampf in ${Math.round(e.vorlauf)} Sekunden, jetzt schon bauen`)}duellpunkt(e){Ue("#duell .du b",this.w).textContent=e.ich,Ue("#duell .er b",this.w).textContent=e.er,this.ansage(e.gewonnen?"Runde gewonnen":"Runde verloren",`${e.ich} zu ${e.er}`,e.gewonnen?"gut2":"")}schuss(){this.streu=Math.min(1,(this.streu||0)+.45)}treffer(e){let t=Ue("#treffer",this.w);t.className="",t.offsetWidth,t.className=e.tot?"an tot":e.kopf?"an kopf":"an";let n=document.createElement("b");n.textContent=e.n,n.className=e.kopf?"kopf":e.schild?"schild":"",Ue("#zahlen",this.w).append(n),(this.zl||=[]).push({e:n,p:[e.p[0]+(Math.random()-.5)*.7,e.p[1]+.2,e.p[2]+(Math.random()-.5)*.7],t:.9})}zahlenBewegen(e,t){this.zl=(this.zl||[]).filter(n=>(n.t-=e,n.t<=0?(n.e.remove(),!1):(n.p[1]+=e*.9,ri.set(...n.p).project(t),n.e.style.display=ri.z>1?"none":"",n.e.style.left=(ri.x*.5+.5)*100+"%",n.e.style.top=(-ri.y*.5+.5)*100+"%",n.e.style.opacity=Math.min(1,n.t*3),n.e.style.scale=1+Math.max(0,n.t-.75)*4,!0)))}getroffen(e,t,n){if(this.schaden=Math.min(1,(this.schaden||0)+.35+e.n/80),!e.von)return;let s=Math.atan2(e.von[0]-n.x,e.von[1]-n.z)-t,r=document.createElement("i");r.style.transform=`rotate(${-s}rad)`,Ue("#richtungen",this.w).append(r),setTimeout(()=>r.remove(),1100)}zeile(e,t,n){let s=document.createElement("div");s.innerHTML=t;let r=Ue(e,this.w);if(r){for(r.append(s);r.childElementCount>6;)r.firstChild.remove();setTimeout(()=>s.remove(),n)}}punkte(e){this.zeile("#punktzeilen",`<b>+${e.p}</b> ${Et(e.text)}`,3200)}ernte(e){this.zeile("#ernte",`<img src="bilder/mat_${e.s}.webp" alt=""><b class="${e.punkt?"p":""}">+${e.n}</b>`,800)}meldung(e){xt[e.art]?this.ansageKlein(Na(e.art),ii[e.stufe]):this.zeile("#ernte",`<img src="bilder/${e.art}.webp" alt=""><b>+${e.menge}</b>`,1100)}meldetext(e){this.ansageKlein(e,ii[2])}ansageKlein(e,t){this.zeile("#punktzeilen",`<b style="color:${t.farbe}">${Et(e)}</b> ${t.id&&xt,""}`,1600)}ansage(e,t,n=""){let s=Ue("#ansage",this.w);s&&(s.className="",s.offsetWidth,s.className="an "+n,Ue("b",s).textContent=e,Ue("span",s).textContent=t)}aus(e){let t={sturm:"im Sturm",sturz:"beim Sturz",hacke:"mit der Spitzhacke",fahrzeug:"mit dem Fahrzeug",verlassen:"hat das Match verlassen"},n=this.m.id,s=xt[e.art]?`mit ${xt[e.art].name}`:t[e.art]||"";this.zeile("#meldungen",e.von?`<b class="${e.von===n?"ich":""}">${Et(e.vonname)}</b> hat <b class="${e.id===n?"ich":""}">${Et(e.name)}</b> ausgeschaltet <small>${Et(s)}</small>`:e.art==="verlassen"?`<b>${Et(e.name)}</b> ${s}`:`<b class="${e.id===n?"ich":""}">${Et(e.name)}</b> schied ${s} aus`,5200),e.von===n&&this.ansage(`${e.name} ausgeschaltet`,`${e.kopf?"Kopftreffer \xB7 ":""}+100 Punkte`,"gut")}sieg(e,t){this.ansage(t?this.m.modus==="duell"?"Duell gewonnen!":"Sturmkrone gewonnen!":"Match vorbei",t?this.m.modus==="duell"?"Das Duell geh\xF6rt dir!":this.s.jagd?"Der Sturm weicht vor der Krone zur\xFCck":"Alle anderen sind raus. Die Insel geh\xF6rt dir!":`Gewonnen: ${e.namen.join(", ")}`,t?"krone":""),this.w.classList.add("siegt")}ergebnis(e){let t=e.stat,n=Ue("#ergebnis",this.w);this.fertig=e,Ue("#rueckkehr",this.w).hidden=!0,setTimeout(()=>{!this.s||!n.isConnected||(document.pointerLockElement&&document.exitPointerLock(),n.innerHTML=`<div class="tafel ${e.platz===1?"krone":""}"><small>${this.m.modus==="uebung"?"\xDCbungsinsel":"Dein Ergebnis"}</small><h2>${e.platz===1?$t("krone")+" Platz 1":"Platz "+e.platz}</h2>
        <div class="werte"><span><b>${t.ausschaltungen}</b>Ausschaltungen</span><span><b>${gn(t.schaden)}</b>Schaden</span><span><b>${t.schuesse?Math.round(100*t.treffer/t.schuesse):0} %</b>Treffer</span>${this.s.jagd?`<span><b>${t.splitter}</b>Splitter</span><span><b>${Math.round(t.krone)} s</b>Krone getragen</span>`:`<span><b>${t.truhen}</b>Truhen</span><span><b>${t.gebaut}</b>Gebaut</span>`}<span><b>${t.orte}</b>Orte</span></div>
        <p class="lohn">${$t("punkt")} +${gn(t.punkte)} Punkte</p><button class="gross" data-t="nochmal">Noch ein Match</button>${e.platz>1?'<button data-t="zusehen">Weiter zusehen</button>':""}<button data-t="raus">Zum Men\xFC</button></div>`,n.hidden=!1,Ue("#pause",this.w).hidden=!0)},e.platz===1?6500:2200)}},ri=new P;var Zd=Object.fromEntries(ii.map((i,e)=>[e,i])),DM=[["spielen","Spielen","spielen"],["shop","Item-Shop","shop"],["spind","Spind","spind"],["sammlung","Sammlung","sammlung"],["aufgaben","Herausforderungen","ziel"],["statistik","Statistiken","statistik"],["regler","Einstellungen","regler"],["entwickler","Entwickler","code"]],LM={krone:"Die Sturmkrone ist zerbrochen. Sammle drei Splitter, schmiede sie in Kronstadt und halte die Krone 90 Sekunden. Wer ausscheidet, fliegt wieder ein.",kronentrupp:"Kronenjagd zu viert. Eure Kronenzeit z\xE4hlt zusammen.",solo:"Alle gegen alle. 100 starten, eine Person tr\xE4gt die Krone.",duo:"Zu zweit gegen 49 andere Paare.",trupp:"Vier in einem Team gegen 24 andere Trupps.",duell:"Eigene Arena, volle Ausr\xFCstung, Bauen an. Wer zuerst f\xFCnf Runden gewinnt, siegt.",schnell:"Kleiner Sturm, Startwaffen, sofort Aktion.",uebung:"Ohne Sturm und ohne Ausscheiden bauen, fahren und schie\xDFen \xFCben."},al=i=>(i*100).toFixed(1).replace(".",",")+" %",kM=["Leicht","Normal","Schwer","Gnadenlos"],Vh=class{constructor(e,t,n){Object.assign(this,{netz:e,raum:t,wege:n}),this.w=document.querySelector("#menue"),this.seite="spielen",this.kat="outfit",this.art="outfit",this.probe=null,this.gruppe=null,this.w.addEventListener("click",s=>this.klick(s)),this.w.addEventListener("input",s=>this.wert(s)),this.w.addEventListener("submit",s=>{s.preventDefault(),this.formular(s.target)}),e.auf("lan",s=>{this.lan=s,this.malen()}),e.auf("konto",s=>{let r=this.k;this.k=s,this.malen(r)}).auf("gruppe",s=>{this.gruppe=s.code?s:null,this.seite==="spielen"&&this.malen()}).auf("fehler",s=>{this.hinweis(s.text,!0),He("nein")}).auf("gekauft",s=>{He("kauf"),this.raum.funkeln(),this.anlegen(s.id),this.hinweis(`${Zt[s.id].name} geh\xF6rt jetzt dir${Zt[s.id].art==="emote"?"":" und ist angezogen"}`)})}hinweis(e,t=!1){let n=document.querySelector("#hinweis");n.textContent=e,n.className="an"+(t?" schlecht":""),clearTimeout(this.hu),this.hu=setTimeout(()=>{n.className=""},3200)}zeigen(e){this.w.hidden=!e,e&&this.malen()}get versatz(){return{shop:.24,spind:.24,sammlung:.24,spielen:.06}[this.seite]??(this.seite==="spielen"?0:.27)}kachel(e,{preis:t=null,an:n=!1}={}){let s=Zd[e.stufe],r=this.k.besitz.includes(e.id);return`<button class="kachel ${n?"an":""} ${this.probe===e.id?"probe":""}" data-ware="${e.id}" style="--s:${s.farbe}"><img src="bilder/${e.id}.webp" alt="" loading="lazy"><b>${Et(e.name)}</b><small>${n?"Ausger\xFCstet":r?"In Besitz":t!=null?`${$t("punkt")}${t<e.preis?`<s>${gn(e.preis)}</s> `:""}${gn(t)}`:$t("schloss")+s.name}</small></button>`}malen(){if(this.w.hidden||!this.k)return;let e=this.k,t=document.activeElement,n=t?.closest?.("#menue")&&t.name,s=n?t.value:null,r=this.w.querySelector(".rollt")?.scrollTop;this.w.dataset.seite=this.seite,this.w.innerHTML=`<header><h1>${$t("krone")}<span>STURM<em>KRONE</em></span></h1><nav aria-label="Hauptmen\xFC">${DM.map(([l,c,h])=>`<button data-seite="${l}" ${l===this.seite?'aria-current="page"':""}>${$t(h)}<span>${c}</span></button>`).join("")}</nav>
      <div class="konto"><b>${Et(e.name)}</b><span class="punkte">${$t("punkt")}${e.entwickler?"Unbegrenzt":gn(e.punkte)}</span></div></header><main>${this["s_"+this.seite](e)}</main>`;let a=this.w.querySelector(".rollt");if(a&&r&&(a.scrollTop=r),n){let l=this.w.querySelector(`[name="${n}"]`);l&&(l.type!=="range"&&(l.value=s),l.focus())}let o=["shop","spind","sammlung"].includes(this.seite)?this.probe:null;this.raum.zeigen(e.ausruestung,o)}s_spielen(e){let t=Ye(),n=this.gruppe,s=e.aufgaben,r=t.modus==="duell",a=n&&!n.leitung,o=r&&n?.leute.length===2;return`<section class="start"><div class="modi" role="radiogroup" aria-label="Spielmodus">${Object.entries(ys).map(([l,[c,h]])=>`<button role="radio" aria-checked="${t.modus===l}" data-modus="${l}"><b>${c}</b><small>${l==="krone"?"mit Wiederkehr":l==="uebung"?"ohne Wertung":l==="duell"?"Arena":h>1?h+" im Team":"allein"}</small></button>`).join("")}</div>
      <div class="karte"><h2>${ys[t.modus][0]}</h2><p class="erklaer">${LM[t.modus]}</p>
      ${t.modus==="uebung"?"":o?'<p class="erklaer">Du spielst gegen deine Gruppe.</p>':`<div class="wahl"><div class="umschalter" role="radiogroup" aria-label="Gegner"><button role="radio" aria-checked="${!!t.privat}" data-privat="1">${r?"Gegen Bot":"Nur Bots"}</button><button role="radio" aria-checked="${!t.privat}" data-privat="0">Echte Spieler</button></div>${t.privat?`<select name="schwere" aria-label="St\xE4rke der Bots">${kM.map((l,c)=>`<option value="${c}" ${+t.schwere===c?"selected":""}>${l}</option>`).join("")}</select>`:""}</div>`}
      <button class="los" data-tu="los" ${a?"disabled":""}>${a?"Warte auf die Leitung":"SPIELEN"}</button></div></section>
      <aside class="rechts">${this.insel(e)}<div class="block"><h2>Heute</h2>${s.map(l=>this.aufgabe(l)).join("")}</div>
      <div class="block"><h2>Gruppe</h2>${n?`<p class="gcode">Code <b>${n.code}</b></p><ul class="leute">${n.leute.map(l=>`<li><img src="bilder/${l.outfit}.webp" alt="">${Et(l.name)}</li>`).join("")}</ul><button data-tu="gruppeweg">Gruppe verlassen</button>`:'<form data-f="gruppe"><input name="code" placeholder="Code" maxlength="6" autocomplete="off" aria-label="Gruppencode"><button>Beitreten</button></form><button data-tu="gruppeneu">Neue Gruppe</button>'}</div>
      ${t.privat&&!this.lan?.an?"</aside>":`<div class="block"><h2>Im Heimnetz spielen</h2>${this.lan?.an?`<p class="klein">Am anderen PC im Browser \xF6ffnen:</p>${this.lan.adressen.slice(0,2).map(l=>`<b class="adresse">${Et(l)}</b>`).join("")||'<p class="klein">Dieser PC ist gerade in keinem Netz.</p>'}<button data-tu="lanaus">Schlie\xDFen</button>`:'<p class="klein">L\xE4sst andere aus eurem WLAN mitspielen, zum Beispiel im 1 gegen 1.</p><button data-tu="lanan">\xD6ffnen</button>'}</div></aside>`}`}insel(e){let t=e.stat.splitter||0,n=mh(t),s=Er[n],r=n?Er[n-1]:null,a=r?.ab||0;return`<div class="block inselfrei"><h2>Befreie die Insel <small>${n} / ${Er.length}</small></h2>${r?`<p class="klein">${r.text}</p>`:'<p class="klein">Eine Maschine hat den Sturm geweckt und die Krone zerbrochen. Jeder Splitter dr\xE4ngt ihn zur\xFCck.</p>'}${s?`<div class="aufgabe"><span>N\xE4chster Ort: ${s.name}</span><b>+${s.lohn}</b><div><i style="width:${100*(t-a)/(s.ab-a)}%"></i></div><small>${t-a} / ${s.ab-a} Splitter</small></div>`:'<p class="klein">Alle Orte sind frei.</p>'}</div>`}aufgabe(e){return`<div class="aufgabe ${e.fertig?"fertig":""}"><span>${Et(e.name)}</span><b>${e.fertig?$t("haken"):"+"+e.lohn}</b><div><i style="width:${100*e.stand/e.ziel}%"></i></div><small>${gn(e.stand)} / ${gn(e.ziel)}</small></div>`}kategorien(e){return`<div class="kats">${Uf.map(([t,n])=>`<button data-kat="${t}" aria-pressed="${e===t}">${n}</button>`).join("")}</div>`}detail(e){let t=Zt[this.probe];if(!t)return'<div class="detail"><p>W\xE4hle links einen Artikel, um ihn anzusehen.</p></div>';let n=Zd[t.stufe],s=e.besitz.includes(t.id),r=t.art==="emote"?e.ausruestung.emotes.includes(t.id):e.ausruestung[t.art]===t.id,a=e.entwickler?0:e.angebote.find(o=>o.id===t.id)?.preis??t.preis;return`<div class="detail" style="--s:${n.farbe}"><small>${n.name} \xB7 ${Uf.find(o=>o[0]===t.art)[1]}</small><h2>${Et(t.name)}</h2>${t.gang==="felix"?"<p>Mit eigenem Gang und eigener Haltung</p>":t.gruppe?"<p>Tanzt gut im Kreis mit anderen</p>":""}
      ${s?t.art==="emote"?`<p>Platz im Emoterad:</p><div class="plaetze">${e.ausruestung.emotes.map((o,l)=>`<button data-rad="${l}" class="${o===t.id?"an":""}" title="${Et(Zt[o]?.name||"leer")}">${l+1}</button>`).join("")}</div>`:`<button class="gross" data-tu="an" ${r?"disabled":""}>${r?"Angezogen und gespeichert":"Anziehen"}</button>`:`<button class="gross" data-tu="kaufen" ${e.punkte<a&&!e.entwickler?"disabled":""}>${$t("punkt")} ${a?gn(a):"Gratis freischalten"}</button>${e.punkte<a&&!e.entwickler?`<p>Dir fehlen noch ${gn(a-e.punkte)} Punkte</p>`:""}`}
      <p class="dreh">${$t("drehen")} Ziehen dreht, Mausrad zoomt</p></div>`}s_shop(e){let t=Ea.filter(r=>r.art===this.kat&&!r.start).sort((r,a)=>a.stufe-r.stufe),n=Math.floor(e.bis/36e5),s=Math.floor(e.bis%36e5/6e4);return`<section class="regal rollt"><div class="kopf"><h2>Tagesangebote</h2><span>${$t("uhr")} neu in ${n} h ${s} min</span></div><div class="kacheln gross">${e.angebote.map(r=>this.kachel(Zt[r.id],{preis:r.preis})).join("")}</div>
      <div class="kopf"><h2>Dauerhafte Sammlung</h2></div>${this.kategorien(this.kat)}<div class="kacheln">${t.map(r=>this.kachel(r,{preis:e.angebote.find(a=>a.id===r.id)?.preis??r.preis})).join("")}</div></section>${this.detail(e)}`}s_spind(e){let t=e.ausruestung,n=Ea.filter(s=>s.art===this.kat&&e.besitz.includes(s.id)).sort((s,r)=>r.stufe-s.stufe);return`<section class="regal rollt"><div class="kopf"><h2>Spind</h2></div>${this.kategorien(this.kat)}<div class="kacheln">${n.map(s=>this.kachel(s,{an:s.art==="emote"?t.emotes.includes(s.id):t[s.art]===s.id})).join("")}</div>
      <div class="kopf"><h2>Ausr\xFCstungssets</h2></div><div class="sets">${[0,1,2,3].map(s=>{let r=e.sets[s];return`<div>${r?`<img src="bilder/${r.a.outfit}.webp" alt=""><b>${Et(r.name)}</b><button data-setladen="${s}">Anlegen</button>`:`<b>Set ${s+1}</b><small>leer</small>`}<button data-setsichern="${s}">${$t("platte")} Aktuelles sichern</button></div>`}).join("")}</div></section>${this.detail(e)}`}s_sammlung(e){let t=Ea.filter(s=>s.art===this.kat),n=t.filter(s=>e.besitz.includes(s.id)).length;return`<section class="regal rollt"><div class="kopf"><h2>Sammlung</h2><span>${e.besitz.length} von ${Ea.length} gesammelt</span></div>${this.kategorien(this.kat)}<p class="erklaer">${n} von ${t.length} in dieser Kategorie</p><div class="kacheln sammel">${t.map(s=>this.kachel(s)).join("")}</div></section>${this.detail(e)}`}s_aufgaben(e){return`<section class="regal schmal rollt"><div class="kopf"><h2>T\xE4gliche Herausforderungen</h2><span>${$t("uhr")} neu in ${Math.floor(e.bis/36e5)} h</span></div>${e.aufgaben.map(t=>this.aufgabe(t)).join("")}
      <div class="kopf"><h2>So verdienst du Punkte</h2></div><table>${[["Ausschaltung",100],["Kronensplitter gefunden",15],["Sturmkrone geschmiedet",120],["Weitschuss \xFCber 100 m",50],["Sturmkrone gewinnen",300],["Unter den letzten 3",150],["Unter den letzten 10",75],["Unter den letzten 25",40],["Match beendet",25],["Neuer Ort entdeckt",10],["Geheimer Ort entdeckt",60],["Je f\xFCnf Truhen",30]].map(([t,n])=>`<tr><td>${t}</td><td>+${n}</td></tr>`).join("")}</table></section>`}s_statistik(e){let t=e.stat;return`<section class="regal schmal rollt"><div class="kopf"><h2>Statistiken</h2></div><div class="zahlenfeld">${[["Matches",t.matches],["Siege",t.siege],["Siegquote",t.matches?Math.round(100*t.siege/t.matches)+" %":"\u2013"],["Top 10",t.top10],["Kronensplitter",t.splitter||0],["Ausschaltungen",t.ausschaltungen],["Meiste in einem Match",t.meiste],["Je Match",t.matches?(t.ausschaltungen/t.matches).toFixed(1).replace(".",","):"\u2013"],["Trefferquote",t.schuesse?Math.round(100*t.treffer/t.schuesse)+" %":"\u2013"],["Schaden",gn(t.schaden)],["Truhen",t.truhen],["Gebaute Teile",gn(t.gebaut)],["Rohstoffe",gn(t.geerntet)],["Gefahren",gn(t.gefahren)+" m"],["Spielzeit",Math.floor(t.spielzeit/3600)+" h "+Math.floor(t.spielzeit%3600/60)+" min"]].map(([s,r])=>`<span><b>${r}</b>${s}</span>`).join("")}</div><div class="kopf"><h2>Letzte Matches</h2></div>${e.verlauf.length?`<table><tr><th>Platz</th><th>Modus</th><th>Ausschaltungen</th><th>Punkte</th></tr>${e.verlauf.map(s=>`<tr class="${s.platz===1?"gold":""}"><td>${s.platz}</td><td>${ys[s.modus]?.[0]||""}</td><td>${s.aus}</td><td>+${gn(s.punkte)}</td></tr>`).join("")}</table>`:'<p class="erklaer">Noch kein gewertetes Match gespielt.</p>'}</section>`}belegungHoeren(e){let t=e.dataset.aktion,n=+e.dataset.platz;this.belegungEnde?.(),e.textContent="Taste dr\xFCcken",e.classList.add("wartet");let s=l=>{this.belegungEnde(),l!==void 0&&Mg(t,n,l),this.neuRegler(e)},r=l=>{l.preventDefault(),l.stopPropagation(),s(l.code==="Escape"?void 0:l.code==="Delete"?null:l.code)},a=l=>{l.preventDefault(),l.stopPropagation(),s("Maus"+l.button)},o=l=>{l.preventDefault(),l.stopPropagation()};this.belegungEnde=()=>{removeEventListener("keydown",r,!0),removeEventListener("mousedown",a,!0),this.belegungEnde=null,setTimeout(()=>{for(let l of["click","contextmenu","mouseup","auxclick"])removeEventListener(l,o,!0)},120)},setTimeout(()=>{addEventListener("keydown",r,!0),addEventListener("mousedown",a,!0);for(let l of["click","contextmenu","mouseup","auxclick"])addEventListener(l,o,!0)},0)}reglerHtml(){let e=Ye(),t=(r,a,o,l)=>`<label><span>${a}</span><select name="${r}" ${l||""}>${o.map(([c,h])=>`<option value="${c}" ${String(e[r])===String(c)?"selected":""}>${h}</option>`).join("")}</select></label>`,n=(r,a,o,l,c,h=u=>Math.round(u*100)+" %")=>`<label><span>${a}</span><input type="range" name="${r}" min="${o}" max="${l}" step="${c}" value="${e[r]}"><output>${h(e[r])}</output></label>`,s=(r,a)=>`<label class="k"><input type="checkbox" name="${r}" ${e[r]?"checked":""}><span>${a}</span></label>`;return`<div class="stufen" role="radiogroup" aria-label="Grafikstufe">${Object.keys(rh).map(r=>`<button role="radio" aria-checked="${e.stufe===r}" data-grafik="${r}">${r[0].toUpperCase()+r.slice(1)}</button>`).join("")}</div>
      <div class="regler"><fieldset><legend>Bild</legend>${t("fenster","Anzeige",[["fenster","Fenster"],["voll","Vollbild"]])}${n("skala","Aufl\xF6sungsskala",.5,1.5,.05)}${s("automatik","Aufl\xF6sung bei Rucklern automatisch senken")}${t("grenze","Bildratengrenze",[[30,"30"],[60,"60"],[90,"90"],[120,"120"],[144,"144"],[240,"240"],[0,"Keine"]])}${s("vsync","V-Sync (an Bildschirm anpassen)")}${n("blickfeld","Blickfeld",70,110,1,r=>r+"\xB0")}${s("fps","Bildrate anzeigen")}</fieldset>
      <fieldset><legend>Grafik</legend>${t("schatten","Schatten",[[0,"Aus"],[1,"Niedrig"],[2,"Mittel"],[3,"Hoch"],[4,"Episch"],[5,"Maximal"]])}${n("sicht","Sichtweite",120,1100,20,r=>r+" m")}${t("texturen","Texturen",[[128,"Niedrig"],[256,"Mittel"],[512,"Hoch"],[1024,"Episch"],[2048,"Maximal"]])}${t("kanten","Kantengl\xE4ttung",[["aus","Aus"],["fxaa","FXAA"],["msaa","MSAA 4\xD7"],["msaa8","MSAA 8\xD7"]])}${s("nachbearbeitung","Nachbearbeitung mit Leuchten")}${s("verdeckung","Umgebungsverdeckung")}${s("strahlen","Sonnenstrahlen")}${s("spiegel","Echte Spiegelung im Wasser")}${t("himmel","Wolken",[[0,"Einfach"],[1,"R\xE4umlich"],[2,"Fein"],[3,"Maximal"]])}${n("partikel","Partikel",.2,2,.1)}${t("gras","Vegetation",[[0,"Ohne Gras"],[4500,"Wenig"],[14e3,"Mittel"],[4e4,"Viel"],[9e4,"Dicht"],[26e4,"Maximal"]])}${n("detail","Detailentfernung",.5,5,.05)}${t("figuren","Figuren",[[0,"Einfach"],[1,"Mittel"],[2,"Fein"],[3,"Sehr fein"],[4,"Maximal"]])}</fieldset>
      <fieldset><legend>Maus</legend>${n("sensX","Empfindlichkeit X-Achse",.01,1,.001,al)}${n("sensY","Empfindlichkeit Y-Achse",.01,1,.001,al)}${n("sensZiel","Beim Zielen",.1,2,.01,al)}${n("sensFern","Im Zielfernrohr",.1,2,.01,al)}${n("sensBau","Im Baumodus",.1,3,.05)}${n("sensUmbau","Beim Bearbeiten",.1,3,.05)}${s("umkehren","Senkrechtes Umschauen umkehren")}${s("umbauLos","Bearbeiten beim Loslassen der Maus best\xE4tigen")}</fieldset><fieldset><legend>Klang</legend>${n("gesamt","Lautst\xE4rke",0,1,.05)}${n("effekte","Ger\xE4usche",0,1,.05)}${n("musik","Musik",0,1,.05)}</fieldset></div>
      <div class="kopf"><h2>Tastaturbelegung</h2><button data-tu="tastenneu">Standard wiederherstellen</button></div>
      <div class="belegung">${il.map(([r,a])=>`<fieldset><legend>${r}</legend>${a.map(([o,l])=>`<div><span>${l}</span>${[0,1].map(c=>`<button data-aktion="${o}" data-platz="${c}">${Et(sl(Qi(o)[c]))||"\u2013"}</button>`).join("")}</div>`).join("")}</fieldset>`).join("")}</div>`}s_regler(e){return`<section class="regal breit rollt"><div class="kopf"><h2>Einstellungen</h2><span>${Et(this.wege.karte())}</span></div>${this.reglerHtml()}
      <div class="kopf"><h2>Konto</h2></div><div class="kontofeld"><form data-f="name"><label>Anzeigename<input name="name" value="${Et(e.name)}" maxlength="16" autocomplete="off"></label><button>\xC4ndern</button></form>
      ${e.gesichert?"<p>Dein Konto ist mit Name und Passwort gesichert.</p>":'<form data-f="sichern"><label>Name<input name="neuname" maxlength="16" autocomplete="username"></label><label>Passwort<input name="neupass" type="password" minlength="8" autocomplete="new-password"></label><button>Konto sichern</button></form>'}
      <form data-f="anmelden"><label>Name<input name="altname" maxlength="16" autocomplete="username"></label><label>Passwort<input name="altpass" type="password" autocomplete="current-password"></label><button>Anmelden</button></form></div></section>`}s_entwickler(e){return`<section class="regal schmal rollt"><div class="kopf"><h2>Entwicklerbereich</h2></div>${e.entwickler?'<p class="erklaer">Dieses Konto hat das Entwicklerrecht. K\xE4ufe kosten nichts, und das pr\xFCft allein der Server.</p><button class="gross" data-tu="alles">Alles freischalten</button>':'<p class="erklaer">Das Entwicklerrecht gibt es nur mit dem Einmalcode vom Spielserver. Er liegt in der Datei <b>entwickler-code.txt</b> im Datenordner und wird nach dem Einl\xF6sen ersetzt.</p><form data-f="entwickler"><input name="ecode" type="password" placeholder="Einmalcode" autocomplete="off" aria-label="Einmalcode"><button>Einl\xF6sen</button></form>'}</section>`}klick(e){let t=e.target.closest("button");if(!t||t.disabled)return;let n=t.dataset,s=this.netz,r=this.k;if((t.type!=="submit"||!t.closest("form"))&&He("klick"),n.aktion)return this.belegungHoeren(t);if(n.tu==="tastenneu")return Sg(),this.neuRegler(t);if(n.tu==="lanan"||n.tu==="lanaus")return s.sagen({a:"lan",an:n.tu==="lanan"});if(n.privat)return Fs({privat:n.privat==="1"}),this.malen();if(n.seite)this.seite=n.seite,this.probe=null,n.seite==="spind"&&(this.kat=this.kat||"outfit"),this.malen();else if(n.modus)Fs({modus:n.modus}),this.malen();else if(n.kat)this.kat=n.kat,this.probe=this.seite==="spind"?n.kat==="emote"?null:r.ausruestung[n.kat]:null,this.malen();else if(n.ware){this.probe=n.ware,this.malen();let a=Zt[n.ware];a.art!=="emote"&&r.besitz.includes(n.ware)&&r.ausruestung[a.art]!==n.ware&&(this.seite==="spind"||e.detail===2)&&this.anlegen(n.ware)}else if(n.rad){let a=r.ausruestung.emotes.map(o=>o===this.probe?null:o);a[+n.rad]=this.probe,s.sagen({a:"ausruesten",was:{emotes:a}})}else n.setladen?(s.sagen({a:"setladen",i:+n.setladen}),this.probe=null,this.raum.funkeln()):n.setsichern?(s.sagen({a:"setsichern",i:+n.setsichern,name:"Set "+(+n.setsichern+1)+" \xB7 "+Zt[r.ausruestung.outfit].name.slice(0,11)}),this.hinweis("Set gesichert")):n.grafik?(ah(n.grafik),this.wege.grafik(),this.neuRegler(t)):n.tu==="los"?this.los():n.tu==="an"?this.anlegen(this.probe):n.tu==="kaufen"?s.sagen({a:"kaufen",id:this.probe}):n.tu==="gruppeneu"?s.sagen({a:"gruppe",tu:"neu"}):n.tu==="gruppeweg"?s.sagen({a:"gruppe",tu:"weg"}):n.tu==="alles"&&(s.sagen({a:"alles"}),this.raum.funkeln(),this.hinweis("Alles freigeschaltet"))}los(){let e=Ye();this.netz.sagen({a:"spielen",modus:e.modus,privat:e.privat&&!this.gruppe,schwere:+e.schwere})}anlegen(e){let t=Zt[e];t.art!=="emote"&&(this.netz.sagen({a:"ausruesten",was:{[t.art]:e}}),this.raum.funkeln([Zd[t.stufe].farbe,"#fff"]),He("punkte"),t.art==="outfit"&&setTimeout(()=>this.raum.jubeln("emote_siegerpose"),60))}neuRegler(e){let t=e.closest("#reglerfenster .tafel");t?t.querySelector(".inhalt").innerHTML=this.reglerHtml():this.malen()}wert(e){let t=e.target,n=t.name,s=Ye();if(!(n in s))return;let r=t.type==="checkbox"?t.checked:t.type==="range"||/^-?\d+$/.test(t.value)?+t.value:t.value;Fs({[n]:r}),n==="fenster"&&(r==="voll"?document.documentElement.requestFullscreen?.():document.fullscreenElement&&document.exitFullscreen()),["gesamt","effekte","musik"].includes(n)&&nl({[n]:r}),t.type==="range"&&(t.nextElementSibling.textContent=["sensX","sensY","sensZiel","sensFern"].includes(n)?al(r):n==="blickfeld"?r+"\xB0":n==="sicht"?r+" m":Math.round(r*100)+" %"),["skala","schatten","sicht","texturen","kanten","nachbearbeitung","verdeckung","partikel","gras","detail","figuren","himmel","strahlen","spiegel"].includes(n)&&(clearTimeout(this.gu),this.gu=setTimeout(()=>this.wege.grafik(),t.type==="range"?200:0)),n==="privat"&&this.malen()}formular(e){let t=Object.fromEntries(new FormData(e)),n=this.netz,s=e.dataset.f;document.activeElement?.blur(),s==="gruppe"&&n.sagen({a:"gruppe",tu:"bei",code:t.code}),s==="name"&&n.sagen({a:"name",name:t.name}),s==="sichern"&&n.sagen({a:"registrieren",name:t.neuname,pass:t.neupass}),s==="anmelden"&&n.sagen({a:"anmelden",name:t.altname,pass:t.altpass}),s==="entwickler"&&n.sagen({a:"entwickler",code:t.ecode})}};var Gh=class{constructor(e,t=!1){this.buehne=e,this.szene=new Ei,this.kamera=new It(30,1,.1,1200),this.himmel=new Ta(this.szene,e.r),this.himmel.setze(t?"bedeckt":"klar"),this.dreh=.35,this.zoom=1,this.mitte=new P(0,1,0),this.t=0,this.stand=new ht,this.szene.add(this.stand),this.effekte=new ka(this.szene),t||this.kulisse();let n=new Hi(14674687,t?.5:.9),s=new Hi(16767392,t?.6:1.1);n.position.set(4,2.5,7),s.position.set(-3,4,-6),this.szene.add(n,s),this.regeln()}regeln(){this.himmel.schatten(Math.max(1,Ye().schatten),11)}kulisse(){let e=Ri({wind:.02}),t=Os(12),n=(h,u,f,d,g=0,_=1)=>{let m=new ve(Pn[h],e);m.position.set(u,f,d),m.rotation.y=g,m.scale.setScalar(_),m.castShadow=m.receiveShadow=!0,this.szene.add(m)},s=new hr(160,90).rotateX(-Math.PI/2),r=s.attributes.position,a=new ve(s,new cn({color:7051838,roughness:1}));a.receiveShadow=!0,a.position.y=-.36,this.szene.add(a);let o=new ve(new fi(1.75,2.05,.34,48),new cn({color:5064296,roughness:.55})),l=new ve(new po(1.76,.035,10,80).rotateX(Math.PI/2),new cn({color:16763210,emissive:16754720,emissiveIntensity:1.5}));o.position.y=-.18,o.receiveShadow=!0,l.position.y=-.03,this.szene.add(o,l);for(let[h,u,f,d,g]of[["baum_ahorn",-7,-9,0,1.1],["baum_eiche",8,-12,1,1.2],["baum_herbst",-13,-16,2,1.2],["baum_tanne",13,-20,0,1.3],["baum_fichte",17,-17,0,1.2],["baum_tanne",-20,-22,0,1.3],["fels_gross",5.6,-5.5,1,1],["fels_mittel",-5,-4.2,2,1],["busch_beere",4.2,-4.4,0,.9],["busch_rund",-3.8,-5.6,0,1],["windmuehle",-26,-48,.4,1.3],["brunnen_krone",0,-13,0,1],["laterne",3.6,-7,2.5,1],["zaun",-6,-7.5,.2,1],["zaun",-10,-7.9,0,1]])n(h,u,-.36,f,d,g);for(let h=0;h<70;h++){let u=t.von(-2.6,-.5),f=t.von(28,110);n(t.aus(["baum_eiche__f","baum_tanne__f","baum_ahorn__f","baum_fichte__f"]),Math.cos(u)*f,-.36,Math.sin(u)*f,t()*6,t.von(1,1.5))}for(let h=0;h<46;h++){let u=t()*6.28,f=t.von(2.6,9);n(t()<.85?"gras":"blumen",Math.cos(u)*f,-.36,Math.sin(u)*f,t()*6,t.von(.8,1.2))}let c=new ve(new uo(70,46,9),new cn({color:8223382,roughness:1,flatShading:!0}));c.position.set(48,18,-170),this.szene.add(c)}leeren(){for(let e of[...this.stand.children])this.stand.remove(e);this.figur?.entfernen(),this.figur=null,this.stueck=null}zeigen(e,t=null){let n=JSON.stringify([e,t]);if(n===this.schluessel)return;this.schluessel=n,this.leeren(),this.t=0;let s=Zt[t],r=s?.art;this.probe=s,this.zustand={boden:!0,halt:null};let a={...e};if(this.mitte.set(0,.95,0),this.weit=6.4,["picke","gleiter","ruecken","fahrzeug","waffenlack"].includes(r)&&!s.leer){let o=r==="fahrzeug"?Yd(s.id):new ve(wt[r==="waffenlack"?"sturmgewehr":s.id],r==="waffenlack"?Ch(s.id):kn());if(r!=="fahrzeug"){o.geometry.computeBoundingBox();let l=o.geometry.boundingBox,c=l.getSize(NM),h=1.75/Math.max(c.x,c.y,c.z),u=l.getCenter(new P);o.scale.setScalar(h),o.position.copy(u).multiplyScalar(-h),o.castShadow=!0;let f=new ht;f.add(o),f.position.y=1.1,r==="picke"&&(f.rotation.z=-.5),this.stueck=f,this.schwebt=!0}else o.scale.setScalar(s.wagen==="monstertruck"?.72:.84),this.stueck=o,this.schwebt=!1,this.weit=9,this.mitte.y=.75,o.traverse(l=>{l.castShadow=!0});this.stand.add(this.stueck),r==="ruecken"?(this.stueck.rotation.y=Math.PI,this.umgedreht=Math.PI):this.umgedreht=0;return}this.umgedreht=0,s&&(r==="emote"||r==="sieg"?this.zustand.emote=s.id:a[r]=s.id),r==="schuhe"&&(this.mitte.y=.25,this.weit=2.6),this.figur=new Da(a),this.figur.setzeStufe(0),this.stand.add(this.figur.wurzel)}jubeln(e){this.figur&&(this.zustand.emote=e,this.jubel=2.6)}funkeln(e=["#ffd84a","#fff","#8fd0ff"]){this.effekte.wolke([0,1.1,0],50,{farbe:e,art:4,gr:.16,gr2:.03,t:1.4,schwer:2,dreh:5,brems:1},3.4,2.4),this.effekte.teilchen(0,1,0,0,0,0,{farbe:e[0],art:3,gr:.5,gr2:5,t:.5,a:.7})}bild(e,t=0){this.t+=e,Yt.uZeit.value+=e,this.himmel.folgen(this.kamera,Tg,e),this.jubel>0&&(this.jubel-=e)<=0&&(this.zustand.emote=null),this.figur&&(this.probe?.art==="landung"&&this.figur.bereit&&Math.floor(this.t/2.6)!==this.landet&&(this.landet=Math.floor(this.t/2.6),this.effekte.landung([0,0,0],this.probe.id),this.figur.stauch=1),this.figur.bewegen(e,this.zustand)),this.stueck&&this.schwebt&&(this.stueck.position.y=1.1+Math.sin(this.t*1.6)*.05),this.zieht||(this.eigen=(this.eigen||0)+e*(this.stueck?.5:0)),this.stand.rotation.y=this.dreh+(this.stueck?this.eigen:0)+this.umgedreht;let n=this.kamera,s=this.weit*this.zoom,r=innerWidth/innerHeight;this.ist=this.ist?this.ist+(s-this.ist)*(1-Math.exp(-e*8)):s,this.vs=(this.vs||0)+(t-(this.vs||0))*(1-Math.exp(-e*7)),this.my=(this.my??.95)+(this.mitte.y-(this.my??.95))*(1-Math.exp(-e*8)),n.position.set(0,this.my+this.ist*.1,this.ist),n.lookAt(0,this.my,0),n.setViewOffset(innerWidth,innerHeight,-this.vs*innerWidth,0,innerWidth,innerHeight),n.aspect=r,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.effekte.bild(n,e,!1,Tg)}},NM=new P,Tg=new P(0,1,0);var Ua=i=>document.querySelector(i),jd=Ua("#welt"),Wh=Ua("#laden"),gA=Ye(),Un,on,ai,ll,_i;function UM(i){Wh.classList.remove("weg"),Wh.querySelector("p").textContent=i}addEventListener("pointerdown",()=>{gg(),nl({gesamt:Ye().gesamt,effekte:Ye().effekte,musik:Ye().musik}),on?.laeuft||kh(!0)},!0);try{_i=new oh(jd),await Om(i=>{Wh.querySelector("i").style.width=i*100+"%"})}catch(i){throw UM(/webgl/i.test(i.message)?"Dieser Browser kann keine 3D-Grafik anzeigen.":"Das Spiel konnte nicht geladen werden. Bitte neu laden."),i}var Fa=new ul,$h={konto:()=>Un.k,karte:()=>_i.karte.replace(/^ANGLE \([^,]*, ?|(?: Direct3D.*| \(0x.*)$/g,""),grafik(){_i.anwenden(),ai.regeln(),on.regeln()},regler(){let i=Ua("#reglerfenster");i.querySelector(".inhalt").innerHTML=Un.reglerHtml(),i.hidden=!1},nochmal:!1};ai=new Gh(_i);ll=new Hh(Fa,$h);on=new Bh(_i,Fa,ll);Un=new Vh(Fa,ai,$h);var Xh=Ua("#reglerfenster");Xh.addEventListener("click",i=>{i.target.closest("[data-zu]")?Xh.hidden=!0:i.target.closest("[data-grafik],[data-aktion],[data-tu]")&&Un.klick(i)});Xh.addEventListener("input",i=>Un.wert(i));Fa.auf("konto",()=>{!on.laeuft&&Un.w.hidden&&Un.zeigen(!0),Wh.classList.add("weg")}).auf("runde",i=>{Un.zeigen(!1),Ua("#blende").className="an",kh(!1),setTimeout(()=>{on.starten(i),on.fangen(),_i.wartet=!0,_i.vorbereiten(on.szene,on.kamera).catch(()=>{}).then(()=>{_i.wartet=!1,Ua("#blende").className=""})},60)}).auf("warten",i=>ll.s&&ll.warten(i)).auf("raus",()=>{on.beenden(),Xh.hidden=!0,Un.zeigen(!0),kh(!0),$h.nochmal&&($h.nochmal=!1,setTimeout(()=>Un.los(),150))}).auf("getrennt",()=>{on.beenden(),Un.zeigen(!0),Un.hinweis("Verbindung zum Spielserver verloren. Ich verbinde neu \u2026",!0)});Fa.verbinden();var ol=null;addEventListener("pointerdown",i=>{i.target===jd&&!on.laeuft&&(ol=[i.clientX,ai.dreh],ai.zieht=!0)});addEventListener("pointermove",i=>{ol&&(ai.dreh=ol[1]+(i.clientX-ol[0])*.009)});addEventListener("pointerup",()=>{ol=null,ai.zieht=!1});jd.addEventListener("wheel",i=>{on.laeuft||(ai.zoom=Math.max(.42,Math.min(1.5,ai.zoom*(i.deltaY>0?1.09:.92))))},{passive:!0});var Ag=performance.now(),Kd=0,Rg=new MessageChannel;function Cg(){Ye().vsync||document.hidden?requestAnimationFrame(zg):Rg.port2.postMessage(0)}Rg.port1.onmessage=()=>zg(performance.now());function zg(i){Cg();let e=on.laeuft?Ye().grenze:Math.min(60,Ye().grenze||60);if(e&&i<Kd-1)return;e&&(Kd=Math.max(i-1e3/e,Kd)+1e3/e);let t=Math.min(.1,(i-Ag)/1e3);Ag=i,!(t<=0)&&(on.laeuft?(on.schleife(t),on.laeuft&&!_i.wartet&&_i.zeichnen(on.szene,on.kamera,t)):Un.k&&(ai.bild(t,Un.versatz),_i.zeichnen(ai.szene,ai.kamera,t)))}Cg();new URLSearchParams(location.search).has("pruefung")&&(window.krone={spiel:on,netz:Fa,menue:Un,raum:ai,buehne:_i,hud:ll});
