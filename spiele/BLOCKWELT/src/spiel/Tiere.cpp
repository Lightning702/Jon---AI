#include "Tiere.hpp"

#include <algorithm>
#include <cmath>
#include <string>

namespace blockwelt {

using namespace fw;

namespace {

constexpr float NAH = 16.0f;
constexpr float FERN = 58.0f;
constexpr size_t HOECHSTENS = 12;

const char* vorsatz(Tierart art) {
    switch (art) {
        case Tierart::Huhn: return "huhn";
        case Tierart::Hase: return "hase";
        case Tierart::Katze: return "ruru";
        default: return "schaf";
    }
}

float mass(Tierart art) { return art == Tierart::Schaf ? 1.25f : (art == Tierart::Huhn ? 1.1f : 1.3f); }

bool frei(const Welt& welt, float x, float y, float z) {
    int bx = static_cast<int>(std::floor(x));
    int by = static_cast<int>(std::floor(y + 0.05f));
    int bz = static_cast<int>(std::floor(z));
    return !welt.festBei(bx, by, bz) && !welt.festBei(bx, by + 1, bz);
}

}

const char* Tierwelt::name(Tierart art) {
    switch (art) {
        case Tierart::Huhn: return "das Huhn";
        case Tierart::Hase: return "den Hasen";
        case Tierart::Katze: return "die Katze";
        default: return "das Schaf";
    }
}

float Tierwelt::wurf() {
    streuung = streuung * 1664525u + 1013904223u;
    return static_cast<float>((streuung >> 8) & 0xffffu) / 65536.0f;
}

void Tierwelt::schritt(float dt, const Welt& welt, Vec3 spieler) {
    nachschub -= dt;
    if (nachschub <= 0.0f && tiere.size() < HOECHSTENS) {
        nachschub = 0.4f;
        float w = wurf() * TAU;
        float r = mische(NAH, FERN * 0.8f, wurf());
        float x = spieler.x + std::cos(w) * r;
        float z = spieler.z + std::sin(w) * r;
        int bx = static_cast<int>(std::floor(x));
        int bz = static_cast<int>(std::floor(z));
        if (welt.geladen(bx, bz)) {
            int h = welt.hoeheBei(bx, bz);
            unsigned char boden = welt.block(bx, h, bz);
            if ((boden == GRAS || boden == SCHNEE) && welt.block(bx, h + 1, bz) == LUFT) {
                Tier t;
                float a = wurf();
                t.art = a < 0.4f ? Tierart::Schaf : (a < 0.65f ? Tierart::Huhn : (a < 0.92f ? Tierart::Hase : Tierart::Katze));
                t.ort = Vec3(static_cast<float>(bx) + 0.5f, static_cast<float>(h + 1), static_cast<float>(bz) + 0.5f);
                t.richtung = t.ziel = wurf() * TAU;
                t.uhr = 1.0f + wurf() * 3.0f;
                tiere.push_back(t);
            }
        }
    }
    tiere.erase(std::remove_if(tiere.begin(), tiere.end(),
                               [&](const Tier& t) {
                                   float dx = t.ort.x - spieler.x;
                                   float dz = t.ort.z - spieler.z;
                                   return dx * dx + dz * dz > FERN * FERN || t.ort.y < 1.0f;
                               }),
                tiere.end());
    for (Tier& t : tiere) {
        if (t.froh > 0.0f) t.froh -= dt;
        t.uhr -= dt;
        if (t.uhr <= 0.0f) {
            bool geht = wurf() < 0.55f;
            t.tempo = geht ? (t.art == Tierart::Hase ? 2.4f : 0.9f) : 0.0f;
            t.uhr = geht ? 1.5f + wurf() * 3.5f : 1.5f + wurf() * 5.0f;
            if (geht) t.ziel = wurf() * TAU;
        }
        if (t.froh > 0.0f) {
            t.tempo = 0.0f;
            t.ziel = std::atan2(spieler.x - t.ort.x, spieler.z - t.ort.z);
        }
        t.richtung += winkelDifferenz(t.richtung, t.ziel) * klemme(dt * 4.0f, 0.0f, 1.0f);
        if (t.tempo > 0.0f) {
            Vec3 n = t.ort + Vec3(std::sin(t.richtung), 0.0f, std::cos(t.richtung)) * (t.tempo * dt);
            Vec3 vorn = t.ort + Vec3(std::sin(t.richtung), 0.0f, std::cos(t.richtung)) * 0.45f;
            int vx = static_cast<int>(std::floor(vorn.x));
            int vz = static_cast<int>(std::floor(vorn.z));
            int fy = static_cast<int>(std::floor(t.ort.y + 0.05f));
            bool tief = !welt.festBei(vx, fy - 1, vz) && !welt.festBei(vx, fy - 2, vz);
            if (tief || !welt.geladen(vx, vz) || welt.block(vx, fy, vz) == WASSER || welt.block(vx, fy - 1, vz) == WASSER) {
                t.ziel = t.richtung + 2.2f + wurf();
                t.tempo = 0.0f;
                t.uhr = 0.7f;
            } else if (frei(welt, vorn.x, t.ort.y, vorn.z)) {
                t.ort.x = n.x;
                t.ort.z = n.z;
                t.takt += dt * t.tempo * (t.art == Tierart::Schaf ? 5.0f : 8.0f);
            } else if (frei(welt, vorn.x, t.ort.y + 1.0f, vorn.z) && frei(welt, t.ort.x, t.ort.y + 1.0f, t.ort.z)) {
                if (t.fall >= 0.0f && welt.festBei(static_cast<int>(std::floor(t.ort.x)), fy - 1, static_cast<int>(std::floor(t.ort.z)))) t.fall = -7.4f;
            } else {
                t.ziel = t.richtung + 1.6f + wurf();
                t.uhr = 0.8f;
                t.tempo = 0.0f;
            }
        }
        t.fall += 22.0f * dt;
        float y = t.ort.y - t.fall * dt;
        int bx = static_cast<int>(std::floor(t.ort.x));
        int bz = static_cast<int>(std::floor(t.ort.z));
        int by = static_cast<int>(std::floor(y));
        if (t.fall > 0.0f && welt.festBei(bx, by, bz)) {
            t.ort.y = static_cast<float>(by + 1);
            t.fall = 0.0f;
        } else if (welt.geladen(bx, bz)) {
            t.ort.y = y;
        }
    }
}

int Tierwelt::zielt(Vec3 auge, Vec3 blick) const {
    int best = -1;
    float weit = 4.2f;
    for (size_t i = 0; i < tiere.size(); ++i) {
        Vec3 d = tiere[i].ort + Vec3(0.0f, 0.45f, 0.0f) - auge;
        float t = punkt(d, blick);
        if (t < 0.0f || t > weit) continue;
        if (laenge(d - blick * t) > 0.75f) continue;
        weit = t;
        best = static_cast<int>(i);
    }
    return best;
}

int Tierwelt::streicheln(Vec3 auge, Vec3 blick) {
    int i = zielt(auge, blick);
    if (i >= 0) tiere[static_cast<size_t>(i)].froh = 3.0f;
    return i;
}

void Tierwelt::zeichnen(Lichtmaler& maler, const Modelle& modelle, float zeit) const {
    maler.stoff(Stoff::Modell);
    const char* namen[] = {"koerper", "kopf", "beinVL", "beinVR", "beinHL", "beinHR", "beinL", "beinR", "armL", "armR", "schwanz"};
    for (const Tier& t : tiere) {
        float hopp = 0.0f;
        if (t.art == Tierart::Hase && t.tempo > 0.0f) hopp = std::fabs(std::sin(t.takt * 0.5f)) * 0.16f;
        if (t.froh > 0.0f) hopp += std::fabs(std::sin(zeit * 9.0f)) * 0.07f;
        float m = mass(t.art);
        Mat4 grund = verschiebung(t.ort + Vec3(0.0f, hopp, 0.0f)) * drehungY(t.richtung) * skalierung(Vec3(m, m, m));
        float schwung = t.tempo > 0.0f ? std::sin(t.takt) * 0.55f : 0.0f;
        for (int k = 0; k < 11; ++k) {
            const Modellteil* teil = modelle.teil(std::string(vorsatz(t.art)) + "." + namen[k]);
            if (!teil) continue;
            Mat4 dreh = einheit();
            if (k == 1) {
                float nick = t.tempo > 0.0f ? std::sin(t.takt) * 0.06f : (t.froh > 0.0f ? -0.2f : std::max(0.0f, std::sin(zeit * 0.5f + t.ziel * 3.0f)) * 0.5f);
                dreh = drehungY(std::sin(zeit * 0.7f + t.ziel) * 0.3f) * drehungX(nick);
            } else if (k >= 2 && k <= 7) {
                bool vor = k == 2 || k == 5 || k == 6;
                dreh = drehungX(vor ? schwung : -schwung);
            } else if (k == 8 || k == 9) {
                dreh = drehungZ((k == 8 ? 1.0f : -1.0f) * (t.fall > 1.0f || t.froh > 0.0f ? 0.5f + 0.5f * std::sin(zeit * 26.0f) : 0.0f));
            } else if (k == 10) {
                dreh = drehungY(std::sin(zeit * 2.2f + t.ziel) * 0.4f);
            }
            maler.modell(grund * verschiebung(teil->angel) * dreh);
            maler.zeichnen(teil->netz);
        }
    }
    maler.modell(einheit());
}

}
