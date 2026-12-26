#include "Reise.hpp"

#include <algorithm>
#include <climits>
#include <cmath>
#include <cstdio>

#include "Welt.hpp"
#include "fw/Werkzeug.hpp"

namespace blockwelt {

using namespace fw;

namespace {

const Schreinart ARTEN[SCHREINE] = {
    {"Schrein der Wiese", "Geh zum Kristall und nimm ihn mit.", "Leichte Füße",
     "Du läufst jetzt ein Viertel schneller.", Vec3(0.36f, 0.95f, 0.42f)},
    {"Schrein der Höhe", "Der Kristall steht auf der Säule. Bau dir eine Treppe, ruf Mini Jon mit T oder wirf eine Perle hinauf.",
     "Hoher Sprung", "Du springst jetzt zwei Blöcke hoch.", Vec3(1.0f, 0.66f, 0.26f)},
    {"Schrein der Tiefe", "Der Kristall liegt sieben Blöcke unter der Mitte. Grab dich hinunter oder zünde das TNT.",
     "Großer Schlag", "Mit Umschalt und Linksklick räumst du 27 Blöcke auf einmal weg.", Vec3(1.0f, 0.36f, 0.38f)},
    {"Schrein des Lichts", "Setz auf jede der vier Säulen einen Glasblock, dann öffnet sich der Kristall.",
     "Sternstein", "Ein neuer Block: Er leuchtet von selbst.", Vec3(0.98f, 0.9f, 0.42f)},
    {"Schrein der Wolken", "Der Kristall schwebt auf einer Insel über dir. Bau dich hoch oder wirf eine Enderperle.",
     "Weiter Wurf", "Deine Enderperle fliegt jetzt viel weiter.", Vec3(0.42f, 0.72f, 1.0f)}};

float zufall(unsigned saat, int nummer) {
    unsigned h = saat * 2246822519u + static_cast<unsigned>(nummer) * 3266489917u + 374761393u;
    h = (h ^ (h >> 15)) * 2654435761u;
    h = (h ^ (h >> 13)) * 1274126177u;
    h ^= h >> 16;
    return static_cast<float>(h & 0xffffffu) / 16777216.0f;
}

struct Platz {
    int x = 0;
    int y = 0;
    int z = 0;
};

Platz platzSuchen(unsigned saat, float mx, float mz, float weite, int radius) {
    Platz best;
    int bestWert = INT_MAX;
    for (int i = 0; i < 90; ++i) {
        float w = static_cast<float>(i) * 2.399963f;
        float r = weite * std::sqrt(static_cast<float>(i) / 90.0f);
        int x = static_cast<int>(std::floor(mx + std::cos(w) * r));
        int z = static_cast<int>(std::floor(mz + std::sin(w) * r));
        int tief = INT_MAX;
        int hoch = 0;
        for (int dz = -radius; dz <= radius; dz += radius / 2 + 1) {
            for (int dx = -radius; dx <= radius; dx += radius / 2 + 1) {
                int h = hoeheAn(x + dx, z + dz, saat);
                tief = std::min(tief, h);
                hoch = std::max(hoch, h);
            }
        }
        int wert = (hoch - tief) * 4 + i / 12;
        if (tief <= MEER + 1) wert += 60 + (MEER + 2 - tief) * 6;
        if (hoch > 62) wert += 40 + hoch - 62;
        if (wert < bestWert) {
            bestWert = wert;
            best = {x, std::max((hoch + tief + 1) / 2, MEER + 2), z};
        }
    }
    if (bestWert >= 60 && weite < 160.0f) return platzSuchen(saat, mx, mz, weite * 1.7f, radius);
    best.y = std::min(best.y, 66);
    return best;
}

struct Maurer {
    unsigned saat;
    std::vector<Vorgabe>& ziel;

    void lege(int x, int y, int z, unsigned char id) {
        if (y > 0 && y < HOEHE) ziel.push_back({x, y, z, id});
    }

    void platte(const Platz& p, int radius, int frei) {
        for (int dz = -radius; dz <= radius; ++dz) {
            for (int dx = -radius; dx <= radius; ++dx) {
                float d = std::sqrt(static_cast<float>(dx * dx + dz * dz));
                if (d > static_cast<float>(radius) + 0.4f) continue;
                int h = hoeheAn(p.x + dx, p.z + dz, saat);
                for (int y = std::min(h, p.y - 2); y < p.y; ++y) lege(p.x + dx, y, p.z + dz, BRUCHSTEIN);
                bool rand = d > static_cast<float>(radius) - 0.7f;
                bool ring = std::fabs(d - static_cast<float>(radius) * 0.55f) < 0.6f;
                lege(p.x + dx, p.y, p.z + dz, rand ? BRUCHSTEIN : (ring ? ZIEGEL : SANDSTEIN));
                for (int y = p.y + 1; y <= p.y + frei; ++y) lege(p.x + dx, y, p.z + dz, LUFT);
            }
        }
    }

    void saeule(int x, int y, int z, int hoch, unsigned char id, unsigned char kappe) {
        for (int i = 0; i < hoch; ++i) lege(x, y + i, z, i == hoch - 1 ? kappe : id);
    }
};

Vec3 mitteUeber(int x, int y, int z) {
    return Vec3(static_cast<float>(x) + 0.5f, static_cast<float>(y) + 0.9f, static_cast<float>(z) + 0.5f);
}

}

const Schreinart& schreinart(int nummer) { return ARTEN[nummer < 0 || nummer >= SCHREINE ? 0 : nummer]; }

Vec3 sockelOrt(const Bauplan& plan, int nummer) {
    float w = static_cast<float>(nummer) / SCHREINE * TAU + 0.3f;
    int x = plan.feuerX + static_cast<int>(std::lround(std::cos(w) * 5.0f));
    int z = plan.feuerZ + static_cast<int>(std::lround(std::sin(w) * 5.0f));
    return Vec3(static_cast<float>(x), static_cast<float>(plan.feuerY + 1), static_cast<float>(z));
}

Bauplan reiseplan(unsigned saat) {
    Bauplan plan;
    int x = 8;
    int z = 8;
    for (int versuch = 0; versuch < 64; ++versuch) {
        if (hoeheAn(x, z, saat) > MEER + 1) break;
        x += 24;
        z += 13;
    }
    plan.startX = x;
    plan.startZ = z;
    Maurer maurer{saat, plan.bloecke};

    float dreh = zufall(saat, 1) * TAU;
    Platz feuer = platzSuchen(saat, static_cast<float>(x) + std::cos(dreh) * 24.0f,
                              static_cast<float>(z) + std::sin(dreh) * 24.0f, 12.0f, 7);
    plan.feuerX = feuer.x;
    plan.feuerY = feuer.y;
    plan.feuerZ = feuer.z;
    maurer.platte(feuer, 7, 14);
    for (int dz = -1; dz <= 1; ++dz) {
        for (int dx = -1; dx <= 1; ++dx) maurer.saeule(feuer.x + dx, feuer.y + 1, feuer.z + dz, 2, BRUCHSTEIN, ZIEGEL);
    }
    maurer.saeule(feuer.x, feuer.y + 3, feuer.z, 2, SANDSTEIN, GLAS);
    for (int i = 0; i < SCHREINE; ++i) {
        Vec3 s = sockelOrt(plan, i);
        maurer.lege(static_cast<int>(s.x), static_cast<int>(s.y), static_cast<int>(s.z), SANDSTEIN);
    }

    for (int i = 0; i < SCHREINE; ++i) {
        float w = dreh + 0.6f + static_cast<float>(i) * TAU * 0.4f + (zufall(saat, 10 + i) - 0.5f) * 0.5f;
        float weit = 85.0f + static_cast<float>(i) * 42.0f;
        Platz p = platzSuchen(saat, static_cast<float>(x) + std::cos(w) * weit,
                              static_cast<float>(z) + std::sin(w) * weit, 34.0f, 5);
        Schrein& s = plan.schreine[static_cast<size_t>(i)];
        s.x = p.x;
        s.y = p.y;
        s.z = p.z;
        if (i == 0) {
            maurer.platte(p, 5, 12);
            for (int sx : {-1, 1}) {
                for (int sz : {-1, 1}) maurer.saeule(p.x + sx * 3, p.y + 1, p.z + sz * 3, 4 - (sx + sz) / 2, BRUCHSTEIN, SANDSTEIN);
            }
            maurer.lege(p.x, p.y + 1, p.z, ZIEGEL);
            s.kristall = mitteUeber(p.x, p.y + 2, p.z);
        } else if (i == 1) {
            maurer.platte(p, 4, 20);
            for (int dy = 1; dy <= 13; ++dy) {
                for (int dz = -1; dz <= 1; ++dz) {
                    for (int dx = -1; dx <= 1; ++dx) {
                        maurer.lege(p.x + dx, p.y + dy, p.z + dz, dy % 4 == 0 || dy == 13 ? ZIEGEL : BRUCHSTEIN);
                    }
                }
            }
            s.kristall = mitteUeber(p.x, p.y + 14, p.z);
        } else if (i == 2) {
            maurer.platte(p, 5, 12);
            for (int dy = -9; dy <= -5; ++dy) {
                for (int dz = -3; dz <= 3; ++dz) {
                    for (int dx = -3; dx <= 3; ++dx) {
                        bool drin = std::abs(dx) < 3 && std::abs(dz) < 3 && dy > -9 && dy < -5;
                        maurer.lege(p.x + dx, p.y + dy, p.z + dz, drin ? LUFT : ZIEGEL);
                    }
                }
            }
            for (int dy = -4; dy < 0; ++dy) maurer.lege(p.x, p.y + dy, p.z, SAND);
            maurer.lege(p.x + 1, p.y - 5, p.z + 1, ENDERPERLE);
            maurer.lege(p.x, p.y, p.z, TNT);
            for (int sx : {-1, 1}) maurer.lege(p.x + sx * 3, p.y + 1, p.z, TNT);
            s.kristall = mitteUeber(p.x, p.y - 8, p.z);
        } else if (i == 3) {
            maurer.platte(p, 6, 12);
            for (int sx : {-1, 1}) {
                maurer.saeule(p.x + sx * 4, p.y + 1, p.z, 2, BRUCHSTEIN, SANDSTEIN);
                maurer.saeule(p.x, p.y + 1, p.z + sx * 4, 2, BRUCHSTEIN, SANDSTEIN);
            }
            maurer.lege(p.x, p.y + 1, p.z, ZIEGEL);
            s.kristall = mitteUeber(p.x, p.y + 2, p.z);
        } else {
            maurer.platte(p, 3, 26);
            maurer.lege(p.x, p.y + 1, p.z, ENDERPERLE);
            const int hoch = p.y + 17;
            const int ix = p.x + 7;
            for (int dz = -5; dz <= 5; ++dz) {
                for (int dx = -5; dx <= 5; ++dx) {
                    float d = std::sqrt(static_cast<float>(dx * dx + dz * dz)) + zufall(saat, 900 + dx * 11 + dz) * 0.8f;
                    if (d > 5.2f) continue;
                    int dick = static_cast<int>(std::lround((5.4f - d) * 0.95f)) + 1;
                    for (int k = 0; k < dick; ++k) {
                        maurer.lege(ix + dx, hoch - k, p.z + dz, k == 0 ? GRAS : (k < 3 ? ERDE : STEIN));
                    }
                    for (int k = 1; k < 7; ++k) maurer.lege(ix + dx, hoch + k, p.z + dz, LUFT);
                }
            }
            maurer.saeule(ix + 3, hoch + 1, p.z + 1, 4, STAMM, STAMM);
            for (int dy = 3; dy <= 6; ++dy) {
                int rad = dy < 6 ? 2 : 1;
                for (int dz = -rad; dz <= rad; ++dz) {
                    for (int dx = -rad; dx <= rad; ++dx) {
                        if ((dx == 0 && dz == 0 && dy < 5) || std::abs(dx) + std::abs(dz) == rad * 2) continue;
                        maurer.lege(ix + 3 + dx, hoch + dy, p.z + 1 + dz, LAUB);
                    }
                }
            }
            maurer.lege(ix - 1, hoch + 1, p.z - 1, SANDSTEIN);
            s.kristall = mitteUeber(ix - 1, hoch + 2, p.z - 1);
        }
    }
    return plan;
}

int Reise::gefundenZahl() const {
    int n = 0;
    for (int i = 0; i < SCHREINE; ++i) n += hat(i) ? 1 : 0;
    return n;
}

int Reise::gebrachtZahl() const {
    int n = 0;
    for (int i = 0; i < SCHREINE; ++i) n += steht(i) ? 1 : 0;
    return n;
}

int Reise::naechster(const Bauplan& plan, Vec3 spieler) const {
    int best = -1;
    float weit = 1e12f;
    for (int i = 0; i < SCHREINE; ++i) {
        if (hat(i)) continue;
        Vec3 d = plan.schreine[static_cast<size_t>(i)].kristall - spieler;
        d.y = 0.0f;
        float l = laengeQuadrat(d);
        if (l < weit) {
            weit = l;
            best = i;
        }
    }
    return best;
}

bool Reise::offen(int nummer, const Bauplan& plan, const Welt& welt) const {
    if (nummer != 3) return true;
    const Schrein& s = plan.schreine[3];
    for (int sx : {-1, 1}) {
        if (welt.block(s.x + sx * 4, s.y + 3, s.z) != GLAS || welt.block(s.x, s.y + 3, s.z + sx * 4) != GLAS) return false;
    }
    return true;
}

bool Reise::flugErlaubt(const Bauplan& plan, Vec3 spieler) const {
    for (int i = 0; i < SCHREINE; ++i) {
        if (hat(i)) continue;
        const Schrein& s = plan.schreine[static_cast<size_t>(i)];
        float dx = static_cast<float>(s.x) - spieler.x;
        float dz = static_cast<float>(s.z) - spieler.z;
        if (dx * dx + dz * dz < 26.0f * 26.0f) return false;
    }
    return true;
}

Reisemeldung Reise::schritt(float dt, const Bauplan& plan, const Welt& welt, Vec3 spieler) {
    if (ruhe > 0.0f) ruhe -= dt;
    Vec3 bauch = spieler + Vec3(0.0f, 0.9f, 0.0f);
    for (int i = 0; i < SCHREINE; ++i) {
        if (hat(i)) continue;
        if (laenge(plan.schreine[static_cast<size_t>(i)].kristall - bauch) > 1.9f) continue;
        if (!offen(i, plan, welt)) {
            if (ruhe > 0.0f) return {};
            ruhe = 4.0f;
            return {Reiseereignis::Verschlossen, i};
        }
        gefunden |= 1 << i;
        return {Reiseereignis::Kristall, i};
    }
    float dx = static_cast<float>(plan.feuerX) + 0.5f - spieler.x;
    float dz = static_cast<float>(plan.feuerZ) + 0.5f - spieler.z;
    float dy = static_cast<float>(plan.feuerY) + 1.0f - spieler.y;
    if (dx * dx + dz * dz < 7.5f * 7.5f && std::fabs(dy) < 7.0f && ruhe <= 0.0f) {
        for (int i = 0; i < SCHREINE; ++i) {
            if (!hat(i) || steht(i)) continue;
            gebracht |= 1 << i;
            ruhe = 0.9f;
            return {Reiseereignis::Gebracht, i};
        }
        if (!vorbei && gebrachtZahl() == SCHREINE) {
            vorbei = true;
            return {Reiseereignis::Finale, 0};
        }
    }
    return {};
}

std::string Reise::sichern() const {
    return "kristalle " + std::to_string(gefunden) + "\nsockel " + std::to_string(gebracht) + "\nfinale " +
           std::to_string(vorbei ? 1 : 0) + "\n";
}

void Reise::lesen(const std::string& inhalt) {
    beginnen();
    int wert = 0;
    for (const std::string& roh : zerlegen(inhalt, '\n')) {
        std::string zeile = putzen(roh);
        if (std::sscanf(zeile.c_str(), "kristalle %d", &wert) == 1) gefunden = wert & 31;
        if (std::sscanf(zeile.c_str(), "sockel %d", &wert) == 1) gebracht = wert & 31;
        if (std::sscanf(zeile.c_str(), "finale %d", &wert) == 1) vorbei = wert != 0;
    }
    gebracht &= gefunden;
    vorbei = vorbei && gebracht == 31;
}

}
