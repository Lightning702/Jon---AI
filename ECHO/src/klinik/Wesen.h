#pragma once

#include "Haus.h"

namespace klinik {

enum Haltung { HALTUNG_STEHEN = 0, HALTUNG_GEHEN, HALTUNG_RENNEN, HALTUNG_GREIFEN, HALTUNG_SITZEN, HALTUNG_LIEGEN, HALTUNG_ARBEITEN, HALTUNG_HORCHEN, HALTUNG_VERNEIGEN, HALTUNGEN };

struct Gelenke {
    float hoehe = 0, neigung = 0, seite = 0;
    float bauch = 0, brust = 0, brustDreh = 0;
    float hals = 0, kopf = 0, kopfDreh = 0, kopfSeite = 0;
    float armV[2] = { 0, 0 }, armS[2] = { 0.1f, 0.1f }, elle[2] = { 0.2f, 0.2f }, hand[2] = { 0, 0 };
    float bein[2] = { 0, 0 }, knie[2] = { 0, 0 }, fuss[2] = { 0, 0 };
};

class Wesen {
public:
    void setzen(Haus& haus, const std::string& art, const Vec3& ort, float blick, Haltung h);
    void haltung(Haltung h) { ziel = h; }
    Haltung haltungJetzt() const { return ziel; }
    void aktualisieren(float dt);
    void zeichnen(Haus& haus, Renderer& r, bool schatten = true) const;
    void hinschauen(const Vec3& p);
    Vec3 kopf() const { return ort + Vec3(0, 1.62f * groesse + jetzt.hoehe * groesse, 0); }
    Vec3 vorn() const { return Vec3(std::sin(blick), 0, -std::cos(blick)); }

    bool da = false;
    bool starr = false;
    Vec3 ort;
    float blick = 0.0f;
    float groesse = 1.0f;
    float tempo = 0.0f;
    std::string art;

private:
    void posieren(Gelenke& g) const;
    Haltung ziel = HALTUNG_STEHEN;
    Gelenke jetzt;
    float phase = 0.0f, zeit = 0.0f, zucken = 0.0f, zuckZeit = 1.0f, saat = 0.0f;
    const Mesh* teile[18] = {};
};

}
