#include "Himmel.hpp"

#include <string>

#include "Lichtmaler.hpp"
#include "fw/GL.hpp"

namespace blockwelt {
namespace {

using namespace fw;

const char* ECKEN_QUELLE = R"(#version 330 core
layout(location = 0) in vec2 aOrt;
out vec2 vBild;
void main() {
    vBild = aOrt;
    gl_Position = vec4(aOrt, 0.0, 1.0);
}
)";

const char* FARB_QUELLE = R"(
in vec2 vBild;
uniform vec3 uBlick;
uniform vec3 uRechts;
uniform vec3 uOben;
uniform float uHalbfeld;
uniform float uSeite;
out vec4 ausgabe;

void main() {
    vec3 d = normalize(uBlick + uRechts * vBild.x * uHalbfeld * uSeite + uOben * vBild.y * uHalbfeld);
    vec3 farbe = himmelston(d, false);
    float nacht = clamp(1.0 - uTag * 1.7, 0.0, 1.0);
    if (nacht > 0.02 && d.y > 0.0) {
        for (int i = 0; i < 2; ++i) {
            vec2 g = vec2(atan(d.z, d.x) * (26.0 + 17.0 * float(i)), asin(d.y) * (30.0 + 19.0 * float(i)));
            vec2 z = floor(g);
            float w = streu(z + 91.0 * float(i));
            vec2 q = fract(g) - vec2(0.25 + 0.5 * streu(z + 3.0), 0.25 + 0.5 * streu(z + 8.0));
            q.x *= max(cos(asin(d.y)), 0.2);
            float s = (1.0 - smoothstep(0.0, 0.11, length(q))) * step(0.62, w);
            farbe += mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.86, 0.66), streu(z + 5.0)) * s * nacht * (0.35 + 2.2 * pow(w, 9.0)) * (0.75 + 0.25 * sin(uZeit * 2.0 + w * 60.0));
        }
        float band = gewoelk(vec2(dot(d, normalize(vec3(0.6, 0.3, -0.7))) * 7.0, d.y * 3.0 + 5.0));
        farbe += vec3(0.05, 0.06, 0.11) * nacht * band * exp(-pow(dot(d, normalize(vec3(0.7, 0.2, 0.65))) * 3.2, 2.0));
        if (uFest > 0.01) {
            float a = d.x * 4.0 + sin(d.z * 3.0 + uZeit * 0.12) * 1.3;
            float vorhang = pow(gewoelk(vec2(a * 1.6 + uZeit * 0.09, uZeit * 0.04)), 2.0);
            float hoch = smoothstep(0.1, 0.3, d.y) * exp(-max(d.y - 0.3, 0.0) * 3.4);
            farbe += mix(vec3(0.08, 0.95, 0.5), vec3(0.5, 0.25, 0.95), smoothstep(0.2, 0.75, d.y)) * vorhang * hoch * 1.7 * uFest * nacht;
        }
        float mond = dot(d, -uSonne);
        farbe += vec3(0.9, 0.93, 1.0) * smoothstep(0.99935, 0.9995, mond) * (0.75 + 0.35 * rauschen(d.xy * 90.0)) * 1.6 * nacht;
        farbe += vec3(0.3, 0.36, 0.55) * pow(max(mond, 0.0), 90.0) * 0.3 * nacht;
    }
    float abend = clamp(1.0 - abs(uSonne.y - 0.05) * 2.7, 0.0, 1.0);
    farbe += mix(vec3(1.0, 0.94, 0.82), vec3(1.0, 0.55, 0.25), abend) * smoothstep(0.9990, 0.99935, dot(d, uSonne)) * 9.0 * smoothstep(-0.06, 0.02, uSonne.y);
    vec3 zu = himmelston(d, true);
    vec3 offen = himmelston(d, false);
    float deck = clamp(length(zu - offen) / max(length(vec3(1.2) - offen), 0.2) * 1.3, 0.0, 1.0);
    ausgabe = vec4(mix(farbe, zu, deck), 1.0);
}
)";

}

Himmel::~Himmel() { freigeben(); }

bool Himmel::erstellen() {
    std::string farbe = std::string(HIMMEL_QUELLE) + FARB_QUELLE;
    if (!schattierer.bauen(ECKEN_QUELLE, farbe.c_str())) return false;
    const float ecken[] = {-1.0f, -1.0f, 3.0f, -1.0f, -1.0f, 3.0f};
    glGenVertexArrays(1, &feld);
    glGenBuffers(1, &puffer);
    glBindVertexArray(feld);
    glBindBuffer(GL_ARRAY_BUFFER, puffer);
    glBufferData(GL_ARRAY_BUFFER, sizeof(ecken), ecken, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 2, GL_FLOAT, GL_FALSE, 2 * sizeof(float), nullptr);
    glBindVertexArray(0);
    return true;
}

void Himmel::freigeben() {
    if (puffer) glDeleteBuffers(1, &puffer);
    if (feld) glDeleteVertexArrays(1, &feld);
    puffer = 0;
    feld = 0;
    schattierer.freigeben();
}

void Himmel::zeichnen(Vec3 blick, Vec3 rechts, Vec3 oben, Vec3 sonne, float tag, float sichtfeld,
                      float seite, float zeit, float fest) {
    if (!feld) return;
    glDisable(GL_DEPTH_TEST);
    glDisable(GL_CULL_FACE);
    glDepthMask(GL_FALSE);
    schattierer.benutzen();
    schattierer.setze("uBlick", blick);
    schattierer.setze("uRechts", rechts);
    schattierer.setze("uOben", oben);
    schattierer.setze("uSonne", sonne);
    schattierer.setze("uTag", tag);
    schattierer.setze("uHalbfeld", std::tan(sichtfeld * 0.5f));
    schattierer.setze("uSeite", seite);
    schattierer.setze("uZeit", zeit);
    schattierer.setze("uFest", fest);
    glBindVertexArray(feld);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glBindVertexArray(0);
    glDepthMask(GL_TRUE);
    glEnable(GL_DEPTH_TEST);
    glEnable(GL_CULL_FACE);
}

}
