#include "Wesen.h"

using namespace echo;

namespace klinik {

void Wesen::setzen(Haus& haus, const std::string& a, const Vec3& o, float b, Haltung h) {
    art = a;
    ort = o;
    blick = b;
    ziel = h;
    da = true;
    starr = false;
    tempo = 0.0f;
    groesse = a == "nachtschwester" ? 1.13f : a == "chirurg" ? 1.06f : 1.0f;
    saat = hash11(o.x * 3.1f + o.z * 7.7f) * 10.0f;
    zeit = saat;
    phase = saat;
    for (int i = 0; i < 18; i++) {
        std::string n = a + "." + std::to_string(i);
        teile[i] = i == 5 ? nullptr : haus.modell(n);
    }
    posieren(jetzt);
}

void Wesen::hinschauen(const Vec3& p) { blick = std::atan2(p.x - ort.x, -(p.z - ort.z)); }

void Wesen::posieren(Gelenke& g) const {
    g = Gelenke();
    bool schwester = art == "nachtschwester";
    float s = std::sin(phase), c = std::cos(phase);
    float atem = std::sin(zeit * 1.3f);
    switch (ziel) {
    case HALTUNG_STEHEN:
        g.brust = -0.05f + atem * 0.015f;
        g.kopfSeite = schwester ? 0.32f : 0.16f;
        g.kopf = schwester ? -0.10f : -0.28f;
        g.armS[0] = g.armS[1] = 0.10f;
        g.elle[0] = schwester ? 0.55f : 0.18f;
        g.elle[1] = schwester ? 0.35f : 0.10f;
        break;
    case HALTUNG_GEHEN:
        g.hoehe = -0.045f + std::fabs(c) * 0.025f;
        g.neigung = -0.10f;
        g.seite = s * 0.05f;
        g.bein[0] = s * 0.42f; g.bein[1] = -s * 0.42f;
        g.knie[0] = -std::max(0.0f, c) * 0.60f - 0.10f; g.knie[1] = -std::max(0.0f, -c) * 0.60f - 0.10f;
        g.fuss[0] = -g.bein[0] * 0.3f; g.fuss[1] = -g.bein[1] * 0.3f;
        g.armV[0] = -s * 0.22f + (schwester ? 0.35f : 0.05f); g.armV[1] = s * 0.22f + (schwester ? 0.20f : 0.05f);
        g.elle[0] = schwester ? 1.0f : 0.25f; g.elle[1] = schwester ? 0.75f : 0.25f;
        g.hand[0] = g.hand[1] = schwester ? 0.5f : 0.0f;
        g.brustDreh = s * 0.10f;
        g.kopfSeite = schwester ? 0.35f + s * 0.10f : 0.12f;
        g.kopf = 0.05f;
        break;
    case HALTUNG_RENNEN:
        g.hoehe = -0.11f + std::fabs(c) * 0.05f;
        g.neigung = -0.36f;
        g.seite = s * 0.08f;
        g.bein[0] = s * 0.95f + 0.25f; g.bein[1] = -s * 0.95f + 0.25f;
        g.knie[0] = -std::max(0.0f, c) * 1.25f - 0.25f; g.knie[1] = -std::max(0.0f, -c) * 1.25f - 0.25f;
        g.armV[0] = 1.45f + s * 0.25f; g.armV[1] = 1.30f - s * 0.25f;
        g.armS[0] = 0.18f; g.armS[1] = 0.18f;
        g.elle[0] = 0.45f; g.elle[1] = 0.60f;
        g.hand[0] = g.hand[1] = -0.5f;
        g.kopf = 0.42f;
        g.kopfSeite = s * 0.22f;
        break;
    case HALTUNG_GREIFEN:
        g.neigung = -0.20f;
        g.brust = -0.14f;
        g.armV[0] = 1.55f; g.armV[1] = 1.45f;
        g.armS[0] = 0.42f; g.armS[1] = 0.42f;
        g.elle[0] = 0.75f; g.elle[1] = 0.85f;
        g.hand[0] = -0.7f; g.hand[1] = -0.6f;
        g.kopf = 0.30f + std::sin(zeit * 38.0f) * 0.05f;
        g.kopfSeite = std::sin(zeit * 31.0f) * 0.13f;
        g.bein[0] = 0.25f; g.bein[1] = -0.20f;
        break;
    case HALTUNG_SITZEN:
        g.hoehe = -0.44f;
        g.brust = -0.12f;
        g.bein[0] = 1.50f; g.bein[1] = 1.45f;
        g.knie[0] = -1.50f; g.knie[1] = -1.45f;
        g.armV[0] = g.armV[1] = 0.50f;
        g.armS[0] = g.armS[1] = 0.06f;
        g.elle[0] = g.elle[1] = 0.70f;
        g.kopf = -0.40f;
        g.kopfSeite = 0.10f;
        break;
    case HALTUNG_LIEGEN:
        g.armS[0] = g.armS[1] = 0.05f;
        g.elle[0] = g.elle[1] = 0.05f;
        break;
    case HALTUNG_ARBEITEN:
        g.neigung = -0.16f;
        g.brust = -0.14f;
        g.armV[0] = 0.75f + std::sin(zeit * 4.0f) * 0.12f; g.armV[1] = 0.80f + std::sin(zeit * 5.3f) * 0.10f;
        g.elle[0] = 0.85f; g.elle[1] = 0.75f + std::sin(zeit * 6.1f) * 0.15f;
        g.kopf = -0.45f;
        break;
    case HALTUNG_HORCHEN:
        g.neigung = -0.12f;
        g.hoehe = -0.05f;
        g.kopf = 0.15f;
        g.kopfDreh = std::sin(zeit * 1.1f) * 0.85f;
        g.kopfSeite = 0.45f * (std::sin(zeit * 0.7f) > 0 ? 1.0f : -1.0f);
        g.armV[0] = 0.55f; g.armV[1] = 0.45f;
        g.elle[0] = 1.25f; g.elle[1] = 1.10f;
        g.hand[0] = g.hand[1] = 0.5f;
        g.bein[0] = 0.15f; g.knie[0] = -0.25f; g.bein[1] = 0.05f; g.knie[1] = -0.2f;
        break;
    case HALTUNG_VERNEIGEN:
        g.neigung = -0.25f;
        g.brust = -0.25f;
        g.kopf = -0.55f;
        g.armV[0] = g.armV[1] = 0.45f;
        g.armS[0] = g.armS[1] = -0.05f;
        g.elle[0] = g.elle[1] = 0.6f;
        break;
    default: break;
    }
    if (ziel != HALTUNG_LIEGEN && ziel != HALTUNG_SITZEN) {
        g.kopfDreh += zucken * 0.8f;
        g.kopfSeite += zucken * 0.5f;
    }
}

void Wesen::aktualisieren(float dt) {
    if (!da || starr) return;
    zeit += dt;
    float schritt = ziel == HALTUNG_RENNEN ? 3.1f : 4.0f;
    phase += tempo * schritt * dt / groesse;
    zuckZeit -= dt;
    if (zuckZeit < 0.0f) {
        zucken = hash11(zeit * 17.0f) > 0.5f ? 1.0f : -1.0f;
        zuckZeit = 0.7f + hash11(zeit * 5.0f) * 3.0f;
    }
    zucken = expDamp(zucken, 0.0f, 7.0f, dt);
    Gelenke z;
    posieren(z);
    float k = 1.0f - std::exp(-(ziel == HALTUNG_GREIFEN ? 22.0f : 11.0f) * dt);
    float* a = reinterpret_cast<float*>(&jetzt);
    const float* b = reinterpret_cast<const float*>(&z);
    for (size_t i = 0; i < sizeof(Gelenke) / sizeof(float); i++) a[i] += (b[i] - a[i]) * k;
}

void Wesen::zeichnen(Haus& haus, Renderer& r, bool schatten) const {
    if (!da) return;
    const Gelenke& g = jetzt;
    auto T = [](float x, float y, float z) { return Mat4::translate(Vec3(x, y, z)); };
    Mat4 wurzel = Mat4::translate(ort) * Mat4::rotateY(-blick) * Mat4::scale(Vec3(groesse, groesse, groesse));
    if (ziel == HALTUNG_LIEGEN) wurzel = Mat4::translate(ort) * Mat4::rotateY(-blick) * Mat4::rotateX(HALF_PI) * T(0, -0.85f, 0.0f);
    Mat4 m[18];
    m[0] = wurzel * T(0, 0.96f + g.hoehe, 0) * Mat4::rotateX(g.neigung) * Mat4::rotateZ(g.seite);
    m[1] = m[0] * T(0, 0.115f, 0) * Mat4::rotateX(g.bauch);
    m[2] = m[1] * T(0, 0.165f, 0) * Mat4::rotateY(g.brustDreh) * Mat4::rotateX(g.brust);
    m[3] = m[2] * T(0, 0.175f, 0.0f) * Mat4::rotateX(g.hals + g.kopf * 0.35f) * Mat4::rotateY(g.kopfDreh * 0.4f);
    m[4] = m[3] * T(0, 0.085f, 0.0f) * Mat4::rotateY(g.kopfDreh * 0.6f) * Mat4::rotateX(g.kopf * 0.65f) * Mat4::rotateZ(g.kopfSeite);
    for (int s = 0; s < 2; s++) {
        float v = s == 0 ? -1.0f : 1.0f;
        m[6 + s * 3] = m[2] * T(v * 0.175f, 0.145f, 0) * Mat4::rotateZ(v * g.armS[s]) * Mat4::rotateX(g.armV[s]);
        m[7 + s * 3] = m[6 + s * 3] * T(0, -0.27f, 0) * Mat4::rotateX(g.elle[s]);
        m[8 + s * 3] = m[7 + s * 3] * T(0, -0.25f, 0) * Mat4::rotateX(g.hand[s]);
        m[12 + s * 3] = m[0] * T(v * 0.082f, -0.055f, 0) * Mat4::rotateX(g.bein[s] - g.neigung);
        m[13 + s * 3] = m[12 + s * 3] * T(0, -0.40f, 0) * Mat4::rotateX(g.knie[s]);
        m[14 + s * 3] = m[13 + s * 3] * T(0, -0.395f, 0) * Mat4::rotateX(g.fuss[s]);
    }
    for (int i = 0; i < 18; i++) if (teile[i]) haus.zeichne(r, teile[i], m[i], schatten);
}

}
