#include "Modelle.hpp"

#include <cstdint>
#include <cstring>
#include <fstream>
#include <iterator>
#include <vector>

namespace blockwelt {

using namespace fw;

namespace {

struct Leser {
    const std::vector<char>& daten;
    size_t stelle = 0;
    bool gut = true;

    template <typename T>
    T hole() {
        T wert{};
        if (sizeof(T) > daten.size() - stelle) {
            gut = false;
            return wert;
        }
        std::memcpy(&wert, daten.data() + stelle, sizeof(T));
        stelle += sizeof(T);
        return wert;
    }
    const char* block(size_t laenge) {
        if (!gut || laenge > daten.size() - stelle) {
            gut = false;
            return nullptr;
        }
        const char* zeiger = daten.data() + stelle;
        stelle += laenge;
        return zeiger;
    }
};

#pragma pack(push, 1)
struct Rohecke {
    float ort[3];
    int8_t normale[3];
    uint8_t achse;
    uint8_t farbe[4];
};
#pragma pack(pop)

}

bool Modelle::laden(const std::string& pfad, bool hochladen) {
    std::ifstream datei(pfad, std::ios::binary);
    if (!datei) return false;
    std::vector<char> daten((std::istreambuf_iterator<char>(datei)), std::istreambuf_iterator<char>());
    Leser leser{daten};
    const char* marke = leser.block(4);
    if (!marke || std::memcmp(marke, "FWM2", 4) != 0) return false;
    uint32_t anzahl = leser.hole<uint32_t>();
    for (uint32_t i = 0; i < anzahl && leser.gut; ++i) {
        uint16_t lang = leser.hole<uint16_t>();
        const char* wort = leser.block(lang);
        if (!wort) return false;
        std::string name(wort, lang);
        Vec3 angel;
        angel.x = leser.hole<float>();
        angel.y = leser.hole<float>();
        angel.z = leser.hole<float>();
        uint32_t eckenzahl = leser.hole<uint32_t>();
        uint32_t folgezahl = leser.hole<uint32_t>();
        uint32_t gruppen = leser.hole<uint32_t>();
        if (gruppen > 64) return false;
        std::vector<uint32_t> klasse(static_cast<size_t>(gruppen) * 3);
        for (uint32_t& wert : klasse) wert = leser.hole<uint32_t>();
        const char* ecken = leser.block(static_cast<size_t>(eckenzahl) * sizeof(Rohecke));
        const char* folge = leser.block(static_cast<size_t>(folgezahl) * 4);
        if (!ecken || !folge) return false;
        Bauer bauer;
        for (uint32_t g = 0; g < gruppen; ++g) {
            float art = klasse[g * 3] == 6 ? -1.0f : (klasse[g * 3] == 5 ? 0.8f : 0.05f);
            uint32_t ab = klasse[g * 3 + 1];
            uint32_t bis = ab + klasse[g * 3 + 2];
            if (bis > folgezahl || bis < ab) return false;
            for (uint32_t k = ab; k < bis; ++k) {
                uint32_t nummer = 0;
                std::memcpy(&nummer, folge + static_cast<size_t>(k) * 4, 4);
                if (nummer >= eckenzahl) return false;
                Rohecke e;
                std::memcpy(&e, ecken + static_cast<size_t>(nummer) * sizeof(Rohecke), sizeof(Rohecke));
                float schatten = 0.55f + 0.45f * static_cast<float>(e.farbe[3]) / 255.0f;
                Vec3 farbe(e.farbe[0] / 255.0f, e.farbe[1] / 255.0f, e.farbe[2] / 255.0f);
                bauer.ecke(Vec3(e.ort[0], e.ort[1], e.ort[2]),
                           normiert(Vec3(e.normale[0] / 127.0f, e.normale[1] / 127.0f, e.normale[2] / 127.0f)),
                           art < 0.0f ? farbe : farbe * schatten, art);
            }
        }
        Modellteil& teil = teile[name];
        teil.angel = angel;
        if (hochladen) teil.netz.hochladen(bauer);
    }
    return leser.gut && !teile.empty();
}

void Modelle::freigeben() {
    for (auto& eintrag : teile) eintrag.second.netz.freigeben();
    teile.clear();
}

const Modellteil* Modelle::teil(const std::string& name) const {
    auto es = teile.find(name);
    return es == teile.end() ? nullptr : &es->second;
}

}
