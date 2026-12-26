#pragma once

#include <array>
#include <string>
#include <vector>

#include "Bloecke.hpp"

namespace blockwelt {

constexpr int SCHREINE = 5;

struct Vorgabe {
    int x;
    int y;
    int z;
    unsigned char block;
};

struct Schrein {
    int x = 0;
    int y = 0;
    int z = 0;
    Vec3 kristall;
};

struct Bauplan {
    int startX = 8;
    int startZ = 8;
    int feuerX = 0;
    int feuerY = 0;
    int feuerZ = 0;
    std::array<Schrein, SCHREINE> schreine;
    std::vector<Vorgabe> bloecke;
};

struct Schreinart {
    const char* name;
    const char* hinweis;
    const char* gabe;
    const char* gabentext;
    Vec3 farbe;
};

const Schreinart& schreinart(int nummer);
Bauplan reiseplan(unsigned saat);
Vec3 sockelOrt(const Bauplan& plan, int nummer);

enum class Reiseereignis { Nichts, Kristall, Verschlossen, Gebracht, Finale };

struct Reisemeldung {
    Reiseereignis art = Reiseereignis::Nichts;
    int nummer = 0;
};

class Welt;

class Reise {
public:
    void beginnen() { gefunden = gebracht = 0; vorbei = false; ruhe = 0.0f; }
    Reisemeldung schritt(float dt, const Bauplan& plan, const Welt& welt, Vec3 spieler);

    bool hat(int nummer) const { return (gefunden >> nummer) & 1; }
    bool steht(int nummer) const { return (gebracht >> nummer) & 1; }
    bool fertig() const { return vorbei; }
    int gefundenZahl() const;
    int gebrachtZahl() const;
    int naechster(const Bauplan& plan, Vec3 spieler) const;
    bool offen(int nummer, const Bauplan& plan, const Welt& welt) const;
    bool flugErlaubt(const Bauplan& plan, Vec3 spieler) const;

    float tempo() const { return hat(0) ? 1.25f : 1.0f; }
    float sprung() const { return hat(1) ? 10.6f : 8.1f; }
    bool raeumt() const { return hat(2); }
    bool sternstein() const { return hat(3); }
    float wurf() const { return hat(4) ? 38.0f : 24.0f; }

    std::string sichern() const;
    void lesen(const std::string& inhalt);

private:
    int gefunden = 0;
    int gebracht = 0;
    bool vorbei = false;
    float ruhe = 0.0f;
};

}
