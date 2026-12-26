#pragma once

#include "../core/Common.h"
#include "../core/Math.h"

namespace klinik {

using namespace em;

enum Ebene { EBENE_KELLER = 0, EBENE_ERD, EBENE_CHIRURGIE, EBENE_STATION, EBENE_PARK, EBENEN };

constexpr float GESCHOSS = 4.0f;
constexpr float DECKE = 3.1f;
constexpr float BREIT = 44.0f;
constexpr float TIEF = 24.0f;

inline float bodenhoehe(int ebene) { return -GESCHOSS + GESCHOSS * (float)ebene; }
inline int ebeneBei(float y) { return clampi((int)std::floor((y + GESCHOSS + 0.6f) / GESCHOSS), 0, EBENEN - 1); }

struct Loch {
    char wand = 'n';
    float a = 0, b = 0, unten = 0, oben = 0;
    bool tuer = false;
    bool blind = false;
};

struct Raum {
    int ebene = 0;
    std::string name, titel, boden, wand, decke;
    float x0 = 0, z0 = 0, x1 = 0, z1 = 0;
    std::vector<Loch> loecher;
    bool enthaelt(float x, float z) const { return x >= x0 && x <= x1 && z >= z0 && z <= z1; }
    Vec3 mitte() const { return Vec3((x0 + x1) * 0.5f, bodenhoehe(ebene), (z0 + z1) * 0.5f); }
    bool treppe() const { return name == "treppe_west" || name == "treppe_ost"; }
    bool aufzug() const { return name == "aufzug"; }
};

struct TuerPlan {
    int ebene = 0;
    float x = 0, z = 0, breit = 1.1f, hoch = 2.15f;
    bool laengsX = true;
    std::string art, schloss;
};

struct DingPlan {
    int ebene = 0;
    std::string name, id;
    Vec3 ort;
    float dreh = 0;
    bool fest = false;
};

struct LampePlan {
    int ebene = 0;
    Vec3 ort;
    float kraft = 0, flackern = 0;
    std::string art, farbe;
};

struct Marke {
    int ebene = 0;
    std::string art, name;
    Vec3 ort;
    float dreh = 0;
    int wert = 0;
};

struct AussenLoch {
    int ebene = 0;
    Loch loch;
};

struct Plan {
    std::vector<Raum> raeume;
    std::vector<TuerPlan> tueren;
    std::vector<DingPlan> dinge;
    std::vector<LampePlan> lampen;
    std::vector<Marke> marken;
    std::vector<AussenLoch> aussen;

    bool laden(const std::string& pfad);
    const Marke* marke(const std::string& art, const std::string& name, int wert = -1) const;
    int raumBei(int ebene, float x, float z) const;
    int raumNamens(int ebene, const std::string& name) const;
};

}
