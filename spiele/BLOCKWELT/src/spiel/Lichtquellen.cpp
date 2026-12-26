#include "Lichtquellen.hpp"

namespace blockwelt {

const char* WELT_ECKEN = R"(#version 330 core
layout(location = 0) in vec3 aOrt;
layout(location = 1) in vec3 aNormale;
layout(location = 2) in vec3 aFarbe;
layout(location = 3) in float aRauheit;
layout(location = 4) in vec2 aBild;
uniform mat4 uModell;
uniform mat4 uSicht;
uniform mat4 uProjektion;
uniform mat4 uSchattenmatrix;
uniform float uZeit;
uniform int uStoff;
out vec3 vOrt;
out vec3 vNormale;
out vec3 vFarbe;
out float vRauheit;
out vec2 vBild;
out vec3 vSchatten;
void main() {
    vec4 welt = uModell * vec4(aOrt, 1.0);
    vNormale = mat3(uModell) * aNormale;
    vRauheit = aRauheit;
    if (uStoff == 1 && aRauheit > 1.5) {
        float k = aRauheit - 2.0;
        welt.x += sin(uZeit * 1.7 + welt.x * 0.7 + welt.z * 0.4) * 0.09 * k;
        welt.z += cos(uZeit * 1.3 + welt.z * 0.6 + welt.x * 0.3) * 0.07 * k;
        vRauheit = 0.0;
    }
    if (uStoff == 2) {
        welt.y += (sin(welt.x * 0.8 + uZeit * 1.1) + sin(welt.z * 0.67 - uZeit * 0.9)) * 0.035;
    }
    vOrt = welt.xyz;
    vFarbe = aFarbe;
    vBild = aBild;
    vec4 s = uSchattenmatrix * vec4(welt.xyz + normalize(vNormale) * 0.05, 1.0);
    vSchatten = s.xyz * 0.5 + 0.5;
    gl_Position = uProjektion * uSicht * welt;
}
)";

const char* WELT_FARBE = R"(
in vec3 vOrt;
in vec3 vNormale;
in vec3 vFarbe;
in float vRauheit;
in vec2 vBild;
in vec3 vSchatten;
uniform int uStoff;
uniform vec3 uAuge;
uniform vec3 uLichtweg;
uniform vec3 uLichtfarbe;
uniform vec3 uUmHimmel;
uniform vec3 uUmBoden;
uniform vec3 uLampe;
uniform float uLampenkraft;
uniform float uSichtweite;
uniform float uSchattenmass;
uniform float uSchattenAn;
uniform float uLeuchten;
uniform float uDeckkraft;
uniform float uDirekt;
uniform vec3 uFarbton;
uniform sampler2DArray uKacheln;
uniform sampler2DShadow uSchattenbild;
out vec4 ausgabe;

float schatten() {
    if (uSchattenAn < 0.5) return 1.0;
    vec2 rand = abs(vSchatten.xy * 2.0 - 1.0);
    float raus = smoothstep(0.82, 0.98, max(rand.x, rand.y));
    if (raus >= 1.0 || vSchatten.z > 1.0) return 1.0;
    float summe = 0.0;
    float schritt = 1.1 / uSchattenmass;
    float weg = vSchatten.z - 0.0006;
    for (int y = -1; y <= 1; ++y) {
        for (int x = -1; x <= 1; ++x) {
            summe += textureLod(uSchattenbild, vec3(vSchatten.xy + vec2(x, y) * schritt, weg), 0.0);
        }
    }
    return mix(summe / 9.0, 1.0, raus);
}

vec3 dunst(vec3 farbe, vec3 blick, float weg) {
    float t = clamp((weg - uSichtweite * 0.42) / (uSichtweite * 0.58), 0.0, 1.0);
    float n = max(t * t * (3.0 - 2.0 * t), 1.0 - exp(-weg * 0.0016));
    return mix(farbe, himmelston(normalize(vec3(blick.x, max(blick.y, 0.015), blick.z)), false), n);
}

vec4 wasser(vec3 blick, float weg) {
    float tief = vFarbe.r;
    vec2 p = vOrt.xz;
    vec2 h = vec2(cos(p.x * 1.7 + p.y * 0.6 + uZeit * 1.6), cos(p.y * 1.9 - p.x * 0.4 - uZeit * 1.3)) * 0.045;
    h += (vec2(rauschen(p * 2.6 + uZeit * 0.5), rauschen(p * 2.6 + 31.0 - uZeit * 0.45)) - 0.5) * 0.16;
    vec3 n = normalize(vec3(h.x, 1.0, h.y));
    float schatt = schatten();
    float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(-blick, n), 0.0), 5.0);
    vec3 spiegel = reflect(blick, n);
    spiegel.y = abs(spiegel.y);
    vec3 grund = mix(vec3(0.10, 0.46, 0.46), vec3(0.012, 0.09, 0.19), smoothstep(0.0, 0.8, tief));
    vec3 farbe = mix(grund * (uUmHimmel * 0.9 + uLichtfarbe * 0.24 * schatt), himmelston(spiegel, true), fresnel);
    vec3 halb = normalize(uLichtweg - blick);
    farbe += uLichtfarbe * pow(max(dot(n, halb), 0.0), 420.0) * 5.0 * schatt;
    float kante = tief + (rauschen(p * 3.1 + uZeit * 0.35) - 0.5) * 0.16;
    float schaum = smoothstep(0.1, 0.03, kante);
    schaum += (1.0 - smoothstep(0.0, 0.03, abs(kante - 0.17 - 0.03 * sin(uZeit * 0.9)))) * 0.4;
    schaum = clamp(schaum, 0.0, 0.8);
    farbe = mix(farbe, vec3(0.82) * (uUmHimmel + uLichtfarbe * 0.5 * schatt), schaum);
    return vec4(dunst(farbe, blick, weg), clamp(0.52 + tief * 0.9 + fresnel + schaum, 0.0, 0.97));
}

void main() {
    vec3 zumPunkt = vOrt - uAuge;
    float weg = length(zumPunkt);
    vec3 blick = zumPunkt / max(weg, 0.001);
    if (uStoff == 2) {
        ausgabe = wasser(blick, weg);
        return;
    }
    vec3 n = normalize(vNormale);
    float mutig = rauschen(vOrt.xz * 0.045) * 0.6 + rauschen(vOrt.xz * 0.19 + 7.0) * 0.4;
    vec3 eigen;
    float ao = 1.0;
    float gluehen = uLeuchten;
    float glanz = clamp(vRauheit, 0.0, 1.0);
    float durch = 0.0;
    if (uStoff == 1) {
        float lage = floor(vBild.x * 0.5);
        vec4 t = texture(uKacheln, vec3(vBild.x - lage * 2.0 - 0.5, vBild.y, lage));
        eigen = t.rgb;
        ao = vFarbe.r;
        if (lage > 23.5) {
            if (t.a < 0.5) discard;
            n = normalize(mix(n * (gl_FrontFacing ? 1.0 : -1.0), vec3(0.0, 1.0, 0.0), lage > 24.5 ? 1.0 : 0.6));
            durch = lage > 24.5 ? 0.35 : 0.5;
        } else if (abs(lage - 11.0) < 0.5) {
            if (t.a < 0.5) discard;
            glanz = 0.7;
        } else {
            float nah = 1.0 - smoothstep(14.0, 42.0, weg);
            if (nah > 0.01) {
                vec3 px = dFdx(vOrt);
                vec3 py = dFdy(vOrt);
                float hx = clamp(dFdx(t.a), -0.3, 0.3);
                float hy = clamp(dFdy(t.a), -0.3, 0.3);
                vec3 r1 = cross(py, n);
                vec3 r2 = cross(n, px);
                float det = dot(px, r1);
                vec3 g = sign(det) * (hx * r1 + hy * r2);
                n = normalize(max(abs(det), 1e-7) * n - g * (lage < 0.5 ? 0.02 : 0.055) * nah);
            }
            ao *= mix(1.0, 0.72 + 0.42 * t.a, 0.8);
        }
        if (lage < 1.5 || lage > 23.5) {
            eigen = mix(eigen, eigen * vec3(1.32, 1.12, 0.62), smoothstep(0.42, 0.82, mutig) * 0.75);
            eigen = mix(eigen, eigen * vec3(0.66, 0.86, 0.72), (1.0 - smoothstep(0.14, 0.42, mutig)) * 0.8);
        } else {
            eigen *= 0.88 + mutig * 0.24;
        }
        if (abs(lage - 17.0) < 0.5) gluehen += 0.6 * t.a;
        if (abs(lage - 20.0) < 0.5) gluehen += smoothstep(0.2, 0.6, eigen.r) * 2.4 + 0.25;
    } else {
        eigen = pow(vFarbe, vec3(2.2));
        if (vRauheit < -0.5) gluehen += 1.6;
    }
    eigen *= uFarbton;

    float licht = schatten();
    float ndl = max(dot(n, uLichtweg), 0.0);
    float wand = mix(ndl, 0.55 + 0.45 * max(dot(blick, uLichtweg), 0.0), durch);
    vec3 um = mix(uUmBoden, uUmHimmel, n.y * 0.5 + 0.5) * ao;
    vec3 farbe = eigen * (um + uLichtfarbe * wand * licht * mix(1.0, ao, 0.35));
    vec3 halb = normalize(uLichtweg - blick);
    farbe += uLichtfarbe * pow(max(dot(n, halb), 0.0), mix(18.0, 120.0, glanz)) * (0.05 + glanz * 0.7) * licht * step(0.001, ndl);
    farbe += uUmHimmel * pow(1.0 - max(dot(n, -blick), 0.0), 4.0) * 0.1 * ao;
    if (uLampenkraft > 0.001) {
        vec3 l = uLampe - vOrt;
        float d = length(l);
        float a = pow(max(1.0 - d / 15.0, 0.0), 2.0);
        farbe += eigen * vec3(1.0, 0.72, 0.4) * a * (0.35 + 0.65 * max(dot(n, l / max(d, 0.01)), 0.0)) * uLampenkraft * mix(0.6, 1.0, ao);
    }
    farbe += eigen * gluehen;
    if (uDirekt < 0.5) {
        farbe = dunst(farbe, blick, weg);
    } else {
        farbe = pow(clamp((farbe * (2.51 * farbe + 0.03)) / (farbe * (2.43 * farbe + 0.59) + 0.14), 0.0, 1.0), vec3(1.0 / 2.2));
    }
    float sicht = uDeckkraft;
    if (uDeckkraft < 0.995) {
        vec3 q = normalize(vec3(blick.x, 0.0, blick.z) + vec3(1e-4));
        sicht *= pow(abs(dot(normalize(vec3(n.x, 0.0, n.z) + vec3(1e-5)), q)), 2.0);
    }
    ausgabe = vec4(farbe, sicht);
}
)";

const char* TIEFE_ECKEN = R"(#version 330 core
layout(location = 0) in vec3 aOrt;
layout(location = 4) in vec2 aBild;
uniform mat4 uModell;
uniform mat4 uSchattenmatrix;
out vec2 vBild;
void main() {
    vBild = aBild;
    gl_Position = uSchattenmatrix * uModell * vec4(aOrt, 1.0);
}
)";

const char* TIEFE_FARBE = R"(#version 330 core
in vec2 vBild;
uniform int uStoff;
uniform sampler2DArray uKacheln;
void main() {
    if (uStoff == 1) {
        float lage = floor(vBild.x * 0.5);
        if (lage > 23.5 || abs(lage - 11.0) < 0.5) {
            if (textureLod(uKacheln, vec3(vBild.x - lage * 2.0 - 0.5, vBild.y, lage), 1.0).a < 0.5) discard;
        }
    }
}
)";

const char* SCHLUSS_ECKEN = R"(#version 330 core
out vec2 vBild;
void main() {
    vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
    vBild = p * 0.5 + 0.5;
    gl_Position = vec4(p, 0.0, 1.0);
}
)";

const char* SCHLUSS_FARBE = R"(#version 330 core
in vec2 vBild;
uniform sampler2D uSzene;
uniform vec2 uMass;
uniform float uBlitz;
out vec4 ausgabe;
vec3 weich(float stufe) {
    vec2 s = exp2(stufe) / uMass;
    vec3 c = textureLod(uSzene, vBild + s * vec2(0.5, 0.2), stufe).rgb;
    c += textureLod(uSzene, vBild + s * vec2(-0.5, -0.2), stufe).rgb;
    c += textureLod(uSzene, vBild + s * vec2(-0.2, 0.5), stufe).rgb;
    c += textureLod(uSzene, vBild + s * vec2(0.2, -0.5), stufe).rgb;
    return max(c * 0.25 - 0.95, 0.0);
}
void main() {
    vec3 farbe = textureLod(uSzene, vBild, 0.0).rgb;
    farbe += weich(2.0) * 0.10 + weich(3.0) * 0.12 + weich(4.0) * 0.12 + weich(5.0) * 0.10;
    farbe *= 1.0 + uBlitz * 0.9;
    vec2 q = vBild - 0.5;
    farbe *= 1.0 - dot(q, q) * 0.34;
    vec3 x = farbe * 0.92;
    x = clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    x = pow(x, vec3(1.0 / 2.2));
    x = clamp(mix(vec3(dot(x, vec3(0.299, 0.587, 0.114))), x, 1.08), 0.0, 1.0);
    x += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    ausgabe = vec4(x, 1.0);
}
)";

}
