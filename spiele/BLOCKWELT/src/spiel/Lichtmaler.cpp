#include "Lichtmaler.hpp"

#include <algorithm>
#include <string>

#include "Lichtquellen.hpp"
#include "fw/Protokoll.hpp"

namespace blockwelt {

using namespace fw;

namespace {

constexpr GLenum FARBPUFFER = 0x8D40;
constexpr GLenum LESEPUFFER = 0x8CA8;
constexpr GLenum MALPUFFER = 0x8CA9;
constexpr GLenum ZWISCHENBILD = 0x8D41;
constexpr GLenum FARBANHANG = 0x8CE0;
constexpr GLenum TIEFENANHANG = 0x8D00;
constexpr GLenum FERTIG = 0x8CD5;
constexpr GLenum HALBFARBE = 0x881A;
constexpr GLenum TIEFE24 = 0x81A6;
constexpr GLenum BILDFELD = 0x8C1A;

using PfnZahl = void(APIENTRY*)(GLsizei, GLuint*);
using PfnWeg = void(APIENTRY*)(GLsizei, const GLuint*);
using PfnBinde = void(APIENTRY*)(GLenum, GLuint);
using PfnBild = void(APIENTRY*)(GLenum, GLenum, GLenum, GLuint, GLint);
using PfnAnhang = void(APIENTRY*)(GLenum, GLenum, GLenum, GLuint);
using PfnSpeicher = void(APIENTRY*)(GLenum, GLsizei, GLenum, GLsizei, GLsizei);
using PfnStand = GLenum(APIENTRY*)(GLenum);
using PfnKopie = void(APIENTRY*)(GLint, GLint, GLint, GLint, GLint, GLint, GLint, GLint, GLbitfield, GLenum);

PfnZahl zieleNeu = nullptr;
PfnWeg zieleWeg = nullptr;
PfnBinde zielBinden = nullptr;
PfnBild zielBild = nullptr;
PfnAnhang zielAnhang = nullptr;
PfnStand zielStand = nullptr;
PfnKopie zielKopie = nullptr;
PfnZahl flaechenNeu = nullptr;
PfnWeg flaechenWeg = nullptr;
PfnBinde flaecheBinden = nullptr;
PfnSpeicher flaecheAnlegen = nullptr;

template <typename T>
bool hole(T& ziel, const char* name) {
    ziel = reinterpret_cast<T>(wglGetProcAddress(name));
    return ziel != nullptr;
}

bool funktionenHolen() {
    return hole(zieleNeu, "glGenFramebuffers") && hole(zieleWeg, "glDeleteFramebuffers") &&
           hole(zielBinden, "glBindFramebuffer") && hole(zielBild, "glFramebufferTexture2D") &&
           hole(zielAnhang, "glFramebufferRenderbuffer") && hole(zielStand, "glCheckFramebufferStatus") &&
           hole(zielKopie, "glBlitFramebuffer") && hole(flaechenNeu, "glGenRenderbuffers") &&
           hole(flaechenWeg, "glDeleteRenderbuffers") && hole(flaecheBinden, "glBindRenderbuffer") &&
           hole(flaecheAnlegen, "glRenderbufferStorageMultisample");
}

}

const char* HIMMEL_QUELLE = R"(#version 330 core
uniform vec3 uSonne;
uniform float uTag;
uniform float uZeit;
uniform float uFest;

float streu(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
}

float rauschen(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(streu(i), streu(i + vec2(1.0, 0.0)), f.x),
               mix(streu(i + vec2(0.0, 1.0)), streu(i + vec2(1.0, 1.0)), f.x), f.y);
}

float gewoelk(vec2 p) {
    float s = 0.0;
    float k = 0.5;
    for (int i = 0; i < 4; ++i) {
        s += rauschen(p) * k;
        p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1;
        k *= 0.5;
    }
    return s;
}

vec3 himmelston(vec3 d, bool wolken) {
    float h = max(d.y, 0.0);
    float abend = clamp(1.0 - abs(uSonne.y - 0.05) * 2.7, 0.0, 1.0);
    float nah = max(dot(d, uSonne), 0.0);
    vec3 oben = mix(vec3(0.007, 0.012, 0.04), vec3(0.10, 0.27, 0.66), uTag);
    vec3 unten = mix(vec3(0.026, 0.038, 0.085), vec3(0.50, 0.70, 0.92), uTag);
    unten = mix(unten, vec3(0.95, 0.46, 0.22), abend * (0.3 + 0.7 * pow(nah, 2.0)) * 0.9);
    vec3 farbe = mix(unten, oben, 1.0 - exp(-h * 3.4));
    vec3 ton = mix(vec3(1.0, 0.92, 0.78), vec3(1.0, 0.5, 0.2), abend);
    farbe += ton * pow(nah, 9.0) * 0.22 * max(uTag, abend * 0.6);
    if (!wolken || d.y < 0.012) return farbe;
    vec2 p = d.xz / (d.y + 0.11) * 1.15 + uZeit * vec2(0.0055, 0.0028);
    float w = gewoelk(p);
    float dicht = smoothstep(0.47, 0.72, w);
    float hell = clamp(0.62 + (w - gewoelk(p + uSonne.xz * 0.16)) * 3.2, 0.25, 1.25);
    vec3 weiss = mix(vec3(0.05, 0.06, 0.11), mix(vec3(0.62, 0.70, 0.82), vec3(1.5, 1.46, 1.38), clamp(hell, 0.0, 1.0)), uTag);
    weiss = mix(weiss, vec3(1.35, 0.62, 0.36) * (0.4 + 0.7 * hell), abend * 0.75);
    return mix(farbe, weiss, dicht * smoothstep(0.012, 0.16, d.y) * 0.92);
}
)";

Lichtmaler::~Lichtmaler() { freigeben(); }

bool Lichtmaler::erstellen(int stufe) {
    if (!funktionenHolen()) {
        warnung("Die Grafikkarte kennt keine Zwischenbilder");
        return false;
    }
    std::string farbe = std::string(HIMMEL_QUELLE) + WELT_FARBE;
    if (!welt.bauen(WELT_ECKEN, farbe.c_str()) || !tiefe.bauen(TIEFE_ECKEN, TIEFE_FARBE) ||
        !schluss.bauen(SCHLUSS_ECKEN, SCHLUSS_FARBE)) {
        warnung("Lichtshader: %s %s %s", welt.fehler().c_str(), tiefe.fehler().c_str(), schluss.fehler().c_str());
        return false;
    }
    schattenmass = stufe >= 2 ? 4096 : (stufe == 1 ? 2048 : 1024);
    schattenweite = stufe >= 2 ? 76.0f : (stufe == 1 ? 50.0f : 34.0f);
    proben = stufe >= 2 ? 4 : (stufe == 1 ? 2 : 0);
    GLint hoechstens = 0;
    glGetIntegerv(0x8D57, &hoechstens);
    proben = std::min(proben, static_cast<int>(hoechstens));

    glGenVertexArrays(1, &leeresFeld);
    glGenTextures(1, &schattenbild);
    glBindTexture(GL_TEXTURE_2D, schattenbild);
    glTexImage2D(GL_TEXTURE_2D, 0, TIEFE24, schattenmass, schattenmass, 0, GL_DEPTH_COMPONENT, GL_UNSIGNED_INT, nullptr);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, 0x884C, 0x884E);
    glTexParameteri(GL_TEXTURE_2D, 0x884D, GL_LEQUAL);
    zieleNeu(1, &schattenziel);
    zielBinden(FARBPUFFER, schattenziel);
    zielBild(FARBPUFFER, TIEFENANHANG, GL_TEXTURE_2D, schattenbild, 0);
    glDrawBuffer(GL_NONE);
    glReadBuffer(GL_NONE);
    bool gut = zielStand(FARBPUFFER) == FERTIG;
    zielBinden(FARBPUFFER, 0);
    if (!gut) warnung("Schattenbild unvollstaendig");
    return gut;
}

void Lichtmaler::puffernLoesen() {
    if (mehrziel) zieleWeg(1, &mehrziel);
    if (ziel) zieleWeg(1, &ziel);
    if (mehrfarbe) flaechenWeg(1, &mehrfarbe);
    if (mehrtiefe) flaechenWeg(1, &mehrtiefe);
    if (zielbild) glDeleteTextures(1, &zielbild);
    mehrziel = ziel = mehrfarbe = mehrtiefe = zielbild = 0;
}

void Lichtmaler::freigeben() {
    if (!zieleWeg || !leeresFeld) return;
    puffernLoesen();
    zieleWeg(1, &schattenziel);
    glDeleteTextures(1, &schattenbild);
    glDeleteVertexArrays(1, &leeresFeld);
    schattenziel = schattenbild = leeresFeld = 0;
    welt.freigeben();
    tiefe.freigeben();
    schluss.freigeben();
}

void Lichtmaler::puffernAnlegen(int breite, int hoehe) {
    puffernLoesen();
    bildBreite = breite;
    bildHoehe = hoehe;
    glGenTextures(1, &zielbild);
    glBindTexture(GL_TEXTURE_2D, zielbild);
    glTexImage2D(GL_TEXTURE_2D, 0, HALBFARBE, breite, hoehe, 0, GL_RGBA, GL_FLOAT, nullptr);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    zieleNeu(1, &ziel);
    zielBinden(FARBPUFFER, ziel);
    zielBild(FARBPUFFER, FARBANHANG, GL_TEXTURE_2D, zielbild, 0);
    for (int versuch = proben; versuch >= 0; versuch = versuch > 0 ? versuch / 2 : -1) {
        zieleNeu(1, &mehrziel);
        zielBinden(FARBPUFFER, mehrziel);
        flaechenNeu(1, &mehrfarbe);
        flaecheBinden(ZWISCHENBILD, mehrfarbe);
        flaecheAnlegen(ZWISCHENBILD, versuch, HALBFARBE, breite, hoehe);
        zielAnhang(FARBPUFFER, FARBANHANG, ZWISCHENBILD, mehrfarbe);
        flaechenNeu(1, &mehrtiefe);
        flaecheBinden(ZWISCHENBILD, mehrtiefe);
        flaecheAnlegen(ZWISCHENBILD, versuch, TIEFE24, breite, hoehe);
        zielAnhang(FARBPUFFER, TIEFENANHANG, ZWISCHENBILD, mehrtiefe);
        if (zielStand(FARBPUFFER) == FERTIG) break;
        zieleWeg(1, &mehrziel);
        flaechenWeg(1, &mehrfarbe);
        flaechenWeg(1, &mehrtiefe);
        mehrziel = mehrfarbe = mehrtiefe = 0;
    }
}

void Lichtmaler::schattenBeginnen(Vec3 mitte, Vec3 lichtweg) {
    Vec3 l = normiert(lichtweg);
    Vec3 oben = std::fabs(l.y) > 0.95f ? Vec3(1.0f, 0.0f, 0.0f) : Vec3(0.0f, 1.0f, 0.0f);
    Vec3 rechts = normiert(kreuz(oben, l));
    Vec3 hoch = kreuz(l, rechts);
    float masche = schattenweite * 2.0f / static_cast<float>(schattenmass);
    float a = std::floor(punkt(mitte, rechts) / masche) * masche;
    float b = std::floor(punkt(mitte, hoch) / masche) * masche;
    Vec3 fest = rechts * a + hoch * b + l * punkt(mitte, l);
    Mat4 blick = blickRichtung(fest + l * 130.0f, fest, hoch);
    schattenmatrix = orthogonal(-schattenweite, schattenweite, -schattenweite, schattenweite, 1.0f, 280.0f) * blick;
    zielBinden(FARBPUFFER, schattenziel);
    glViewport(0, 0, schattenmass, schattenmass);
    glDepthMask(GL_TRUE);
    glClear(GL_DEPTH_BUFFER_BIT);
    glEnable(GL_DEPTH_TEST);
    glEnable(GL_POLYGON_OFFSET_FILL);
    glPolygonOffset(1.6f, 3.0f);
    tiefe.benutzen();
    tiefe.setze("uSchattenmatrix", schattenmatrix);
    tiefe.setze("uKacheln", 0);
    glActiveTexture(GL_TEXTURE0);
    glBindTexture(BILDFELD, kachelbild);
    schattenlauf = true;
}

void Lichtmaler::schattenEnden() {
    glDisable(GL_POLYGON_OFFSET_FILL);
    zielBinden(FARBPUFFER, 0);
    schattenlauf = false;
}

void Lichtmaler::bildBeginnen(int breite, int hoehe) {
    if (breite != bildBreite || hoehe != bildHoehe || !mehrziel) puffernAnlegen(breite, hoehe);
    zielBinden(FARBPUFFER, mehrziel);
    glViewport(0, 0, breite, hoehe);
    glDepthMask(GL_TRUE);
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
}

void Lichtmaler::weltBeginnen(const Umgebung& u) {
    welt.benutzen();
    welt.setze("uSicht", u.sicht);
    welt.setze("uProjektion", u.projektion);
    welt.setze("uSchattenmatrix", schattenmatrix);
    welt.setze("uAuge", u.auge);
    welt.setze("uSonne", normiert(u.sonne));
    welt.setze("uLichtweg", normiert(u.lichtweg));
    welt.setze("uLichtfarbe", u.lichtfarbe);
    welt.setze("uUmHimmel", u.himmel);
    welt.setze("uUmBoden", u.boden);
    welt.setze("uLampe", u.lampe);
    welt.setze("uLampenkraft", u.lampenkraft);
    welt.setze("uSichtweite", u.sichtweite);
    welt.setze("uSchattenmass", static_cast<float>(schattenmass));
    welt.setze("uSchattenAn", u.direkt ? 0.0f : 1.0f);
    welt.setze("uDirekt", u.direkt ? 1.0f : 0.0f);
    welt.setze("uZeit", u.zeit);
    welt.setze("uTag", u.tag);
    welt.setze("uFest", u.fest);
    welt.setze("uKacheln", 0);
    welt.setze("uSchattenbild", 1);
    glActiveTexture(GL_TEXTURE0 + 1);
    glBindTexture(GL_TEXTURE_2D, schattenbild);
    glActiveTexture(GL_TEXTURE0);
    glBindTexture(BILDFELD, kachelbild);
    stoff(Stoff::Modell);
    modell(einheit());
    toenung(Vec3(1.0f, 1.0f, 1.0f));
    leuchten(0.0f);
    deckkraft(1.0f);
}

void Lichtmaler::bildAbschliessen(float blitz) {
    zielBinden(LESEPUFFER, mehrziel);
    zielBinden(MALPUFFER, ziel);
    zielKopie(0, 0, bildBreite, bildHoehe, 0, 0, bildBreite, bildHoehe, GL_COLOR_BUFFER_BIT, GL_NEAREST);
    zielBinden(FARBPUFFER, 0);
    glViewport(0, 0, bildBreite, bildHoehe);
    glDisable(GL_DEPTH_TEST);
    glDisable(GL_CULL_FACE);
    glDisable(GL_BLEND);
    glActiveTexture(GL_TEXTURE0);
    glBindTexture(GL_TEXTURE_2D, zielbild);
    glGenerateMipmap(GL_TEXTURE_2D);
    schluss.benutzen();
    schluss.setze("uSzene", 0);
    schluss.setze("uMass", Vec2(static_cast<float>(bildBreite), static_cast<float>(bildHoehe)));
    schluss.setze("uBlitz", klemme(blitz, 0.0f, 1.0f));
    glBindVertexArray(leeresFeld);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glBindVertexArray(0);
    glEnable(GL_DEPTH_TEST);
    glEnable(GL_CULL_FACE);
    glClear(GL_DEPTH_BUFFER_BIT);
}

void Lichtmaler::kacheln(unsigned kennung) { kachelbild = kennung; }

void Lichtmaler::stoff(Stoff art) { (schattenlauf ? tiefe : welt).setze("uStoff", static_cast<int>(art)); }

void Lichtmaler::modell(const Mat4& matrix) { (schattenlauf ? tiefe : welt).setze("uModell", matrix); }

void Lichtmaler::toenung(Vec3 farbe) {
    if (!schattenlauf) welt.setze("uFarbton", farbe);
}

void Lichtmaler::leuchten(float wert) {
    if (!schattenlauf) welt.setze("uLeuchten", wert);
}

void Lichtmaler::deckkraft(float wert) {
    if (!schattenlauf) welt.setze("uDeckkraft", wert);
}

void Lichtmaler::zeichnen(const Netz& netz) { netz.zeichnen(); }

}
