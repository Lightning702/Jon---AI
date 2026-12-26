#pragma once

#include <cmath>

#include "fw/Mathe.hpp"

namespace blockwelt {

constexpr int KACHELN = 32;
constexpr int KACHEL = 128;
constexpr int LAUBWERK = 24;
constexpr int HALME = 25;
constexpr int BLUME_ROT = 26;
constexpr int BLUME_GELB = 27;
constexpr int DISTEL = 28;
constexpr int BLUME_BLAU = 29;

class Atlas {
public:
    ~Atlas();

    bool erstellen();
    void freigeben();
    unsigned kennung() const { return textur; }

    static fw::Vec2 bildpunkt(int kachel, float u, float v) {
        return fw::Vec2(static_cast<float>(kachel) * 2.0f + 0.5f + u, v);
    }
    static int kachelAus(fw::Vec2 bild) { return static_cast<int>(std::floor(bild.x * 0.5f)); }

private:
    unsigned textur = 0;
};

}
