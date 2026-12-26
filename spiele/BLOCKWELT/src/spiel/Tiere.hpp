#pragma once

#include <vector>

#include "Lichtmaler.hpp"
#include "Modelle.hpp"
#include "Welt.hpp"

namespace blockwelt {

enum class Tierart { Schaf, Huhn, Hase, Katze };

struct Tier {
    Tierart art = Tierart::Schaf;
    fw::Vec3 ort;
    float fall = 0.0f;
    float richtung = 0.0f;
    float ziel = 0.0f;
    float uhr = 0.0f;
    float takt = 0.0f;
    float tempo = 0.0f;
    float froh = 0.0f;
};

class Tierwelt {
public:
    void leeren() { tiere.clear(); }
    void schritt(float dt, const Welt& welt, fw::Vec3 spieler);
    void zeichnen(Lichtmaler& maler, const Modelle& modelle, float zeit) const;
    int streicheln(fw::Vec3 auge, fw::Vec3 blick);
    int zielt(fw::Vec3 auge, fw::Vec3 blick) const;
    size_t zahl() const { return tiere.size(); }
    const std::vector<Tier>& alle() const { return tiere; }
    static const char* name(Tierart art);

private:
    float wurf();

    std::vector<Tier> tiere;
    unsigned streuung = 77777;
    float nachschub = 0.0f;
};

}
