import * as THREE from 'three';

export const stoffWerte = {
  uDetail: { value: null },
  uZeit: { value: 0 },
  uRand: { value: 0.35 },
  uSturm: { value: new THREE.Vector4(0, 0, 99999, 0) },
};

const DICHTE = '1.0,14.0,8.0,9.0,5.0,3.0,0.7,1.0,0.7,0.35,0.55,0.9,1.1,0.33,0.5,0.6,5.0';
const FEIN = '1.0,7.0,6.0,7.0,5.0,3.0,3.0,1.0,1.0,1.0,1.0,2.0,2.0,1.0,1.0,1.0,1.0';

const KOPF_V = `
attribute vec4 farbe;
attribute vec2 stoff;
flat varying int vStoff;
varying float vGlut;
varying vec4 vFarbe;
varying vec3 vOrt;
varying vec3 vOrtN;
varying vec3 vTx;
varying vec3 vTy;
`;

const KOPF_F = `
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
const float DICHTE[17] = float[17](${DICHTE});
const float FEIN[17] = float[17](${FEIN});
`;

export function stoffAnpassen(mat, { fein = false, wind = 0, blitz = false, bild = null, schuh = false, lack = false } = {}) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = stoffWerte.uDetail;
    sh.uniforms.uZeit = stoffWerte.uZeit;
    sh.uniforms.uRand = stoffWerte.uRand;
    if (bild) sh.uniforms.uBild = { value: bild };
    if (blitz) sh.uniforms.uBlitz = mat.userData.blitz || (mat.userData.blitz = { value: new THREE.Vector4(1, 1, 1, 0) });
    if (schuh) sh.uniforms.uSchuh = mat.userData.schuh || (mat.userData.schuh = { value: new THREE.Vector4(1, 1, 1, 0) });
    if (lack) sh.uniforms.uLack = mat.userData.lack || (mat.userData.lack = { value: new THREE.Vector4(1, 1, 1, -1) });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\n${KOPF_V}\nuniform float uZeit;${bild ? 'attribute vec2 bildort; varying vec2 vBild;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vStoff = int(stoff.x + 0.5);
        vGlut = stoff.y * 0.01;
        vFarbe = vec4(pow(farbe.rgb, vec3(2.2)), farbe.a);
        vOrt = position;
        ${bild ? 'vBild = bildort;' : ''}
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
        ${wind ? `
        float schwung = vStoff == 12 ? 1.0 : (vStoff == 11 ? 0.25 : 0.0);
        if (schwung > 0.0) {
          vec3 wo = vec3(0.0);
          #ifdef USE_BATCHING
            wo = batchingMatrix[3].xyz;
          #endif
          float wh = max(transformed.y - 0.6, 0.0) * ${wind.toFixed(3)} * schwung;
          transformed.x += sin(uZeit * 1.6 + wo.x * 0.35 + transformed.y * 0.7) * wh;
          transformed.z += cos(uZeit * 1.25 + wo.z * 0.35 + transformed.x * 0.9) * wh * 0.7;
        }` : ''}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${KOPF_F}${blitz ? 'uniform vec4 uBlitz;' : ''}${schuh ? 'uniform vec4 uSchuh;' : ''}${lack ? 'uniform vec4 uLack;' : ''}${bild ? 'uniform sampler2D uBild; varying vec2 vBild;' : ''}`)
      .replace('#include <map_fragment>', `
        ${wind ? 'if (vStoff == 12) { float nah = length(vViewPosition); if (nah < 4.4 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > smoothstep(1.8, 4.4, nah)) discard; }' : ''}
        ${blitz || lack ? 'float dicht = length(vViewPosition); if (dicht < 0.8 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > smoothstep(0.36, 0.8, dicht)) discard;' : ''}
        vec3 an = abs(vOrtN);
        float dd = ${fein ? 'DICHTE[vStoff] * FEIN[vStoff]' : 'DICHTE[vStoff]'};
        vec2 duv;
        if (an.y > an.x && an.y > an.z) { duv = vOrt.xz; gBasis1 = vTx; gBasis2 = cross(vTx, vTy); }
        else if (an.x > an.z) { duv = vOrt.zy; gBasis1 = cross(vTx, vTy); gBasis2 = vTy; }
        else { duv = vOrt.xy; gBasis1 = vTx; gBasis2 = vTy; }
        gDetail = texture(uDetail, vec3(duv * dd, float(vStoff)));
        diffuseColor.rgb = vFarbe.rgb * (gDetail.b * 1.4167) * diffuse;
        ${bild ? 'if (vBild.x + vBild.y > 1e-5) diffuseColor.rgb *= texture2D(uBild, vBild).rgb;' : ''}
        ${schuh ? `if (uSchuh.a > 0.0 && vOrt.y < 0.105) {
          float hell = dot(diffuseColor.rgb, vec3(0.35, 0.5, 0.15));
          diffuseColor.rgb = vOrt.y < 0.022 ? diffuseColor.rgb : uSchuh.rgb * (0.45 + 0.75 * sqrt(hell));
        }` : ''}
        ${lack ? `float glanzlack = 0.0;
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
        }` : ''}
        diffuseColor.rgb *= mix(vec3(0.62, 0.60, 0.74), vec3(1.0), smoothstep(0.0, 1.0, vFarbe.a));`)
      .replace('#include <color_fragment>', '#if defined( USE_COLOR )\nif (vStoff == 7 || vStoff == 8 || vStoff == 10 || vStoff == 14) diffuseColor.rgb *= vColor.rgb;\n#endif')
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(gDetail.a, 0.05, 1.0);${wind ? 'bool glas = vStoff == 0 && vGlut < 0.01 && vFarbe.b > vFarbe.r * 1.5; if (glas) roughnessFactor = 0.07;' : ''}`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = vStoff == 5 ? 0.72 : (vStoff == 14 ? 0.35 : (vStoff == 16 ? 0.6 : 0.0));${wind ? 'if (glas) { metalnessFactor = 0.55; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.75, 0.9), 0.35); }' : ''}`)
      .replace('#include <normal_fragment_maps>', `
        if (!(dot(normal, normal) > 0.25)) normal = normalize(vViewPosition);
        vec2 dn = (gDetail.rg * 2.0 - 1.0);
        if (vStoff > 0) { vec3 nn = normal + (gBasis1 * dn.x + gBasis2 * dn.y) * 0.9; if (dot(nn, nn) > 0.01) normal = normalize(nn); }`)
      .replace('#include <emissivemap_fragment>', `
        totalEmissiveRadiance += vFarbe.rgb * vGlut * (0.9 + 0.1 * sin(uZeit * 3.0));
        ${wind ? `if (glas) { float hs = vOrt.x + vOrt.z + vOrt.y * 0.8; float st = smoothstep(0.0, 0.02, fract(hs * 0.62) - 0.34) * smoothstep(0.02, 0.0, fract(hs * 0.62) - 0.52) + smoothstep(0.0, 0.02, fract(hs * 0.62) - 0.57) * smoothstep(0.02, 0.0, fract(hs * 0.62) - 0.61); vec3 rs = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); totalEmissiveRadiance += mix(vec3(0.16, 0.24, 0.26), vec3(0.20, 0.42, 0.72), smoothstep(-0.05, 0.45, rs.y)) * (0.45 + st * 0.55); }` : ''}
        ${lack ? 'totalEmissiveRadiance += uLack.rgb * glanzlack * 1.6;' : ''}
        ${blitz ? 'totalEmissiveRadiance += uBlitz.rgb * uBlitz.a;' : ''}`)
      .replace('#include <aomap_fragment>', `
        float schatt = mix(0.35, 1.0, vFarbe.a);
        reflectedLight.indirectDiffuse *= schatt;
        reflectedLight.indirectSpecular *= schatt;
        #if NUM_DIR_LIGHTS > 0
          if (vStoff == 12) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.25, 0.45) * directionalLights[0].color * pow(clamp(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.0, 1.0), 3.0) * 0.32 * vFarbe.a;
        #endif
        reflectedLight.directDiffuse *= mix(0.8, 1.0, vFarbe.a);
        float randL = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * randL * uRand * schatt * (0.55 + 0.45 * normal.y);`);
  };
  const vorher = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh) => { vorher(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'if (!(outgoingLight.r >= 0.0 && outgoingLight.g >= 0.0 && outgoingLight.b >= 0.0)) outgoingLight = diffuseColor.rgb * 0.5;\noutgoingLight = min(outgoingLight, vec3(40.0));\n#include <opaque_fragment>'); };
  mat.customProgramCacheKey = () => `stoff-${fein}-${wind}-${blitz}-${!!bild}-${schuh}-${lack}`;
  return mat;
}

export function stoffmaterial(opt = {}) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 1, transparent: !!opt.durchsichtig, opacity: opt.deck ?? 1, side: opt.beidseitig ? THREE.DoubleSide : THREE.FrontSide });
  m.envMapIntensity = opt.umgebung ?? 0.8;
  return stoffAnpassen(m, opt);
}

export function geometrieAnpassen(g) {
  if (g.attributes.color) {
    g.setAttribute('farbe', g.attributes.color);
    g.deleteAttribute('color');
  }
  if (g.attributes.uv) {
    g.setAttribute('stoff', g.attributes.uv);
    g.deleteAttribute('uv');
  }
  if (g.attributes.uv1) {
    g.setAttribute('bildort', g.attributes.uv1);
    g.deleteAttribute('uv1');
  }
  return g;
}
