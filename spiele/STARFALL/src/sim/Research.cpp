#include "Research.hpp"

#include "../engine/math/Scalar.hpp"
#include "../engine/platform/FileSystem.hpp"

#include <sstream>

namespace sf {
namespace {

constexpr f64 kHoldSeconds = 1.2;

}

const std::vector<ResearchGoal>& Research::goals() {
    static const std::vector<ResearchGoal> list = {
        {"annaeherung", "ANNAEHERUNG", "Fliege naeher als 15 r_g heran (Mausrad)",
         "Der schwarze Schatten ist groesser als der Horizont, weil Licht in der Naehe eingefangen wird."},
        {"stern", "STERNENSTURZ", "Wirf einen Stern hinein (T) und sieh zu, wie er zerreisst",
         "Die Gezeiten ziehen an der nahen Seite staerker als an der fernen. Das nennt man Spaghettifizierung."},
        {"draufsicht", "DRAUFSICHT", "Schau fast senkrecht auf die Scheibe (ziehen)",
         "Von oben siehst du den Photonenring als fast perfekten Kreis."},
        {"kante", "GEBOGENES LICHT", "Schau genau von der Kante auf die Scheibe",
         "Der Bogen ueber dem Loch ist die Rueckseite der Scheibe. Die Schwerkraft biegt ihr Licht zu dir."},
        {"zeit", "ZEITREISE", "Finde den Ort, an dem 1 Stunde fern von hier 2 Stunden dauert",
         "Bei 2,67 r_g laeuft deine Uhr nur noch halb so schnell. Du reist in die Zukunft der anderen."},
        {"ruhend", "STILLSTAND", "Bringe den Spin auf 0 (Regler oder Taste 4)",
         "Ohne Drehung liegt die letzte stabile Bahn bei genau 6 r_g."},
        {"wirbel", "WIRBEL", "Drehe das Loch auf Spin 0,99 oder mehr",
         "Schnelle Drehung reisst den Raum mit. Die Scheibe rueckt fast bis an den Horizont."},
        {"jet", "KOSMISCHER STRAHL", "Stelle die Jetstaerke auf 3 und schau schraeg von oben",
         "Jets schiessen mit fast Lichtgeschwindigkeit heraus und reichen weiter als ganze Galaxien."},
        {"gigant", "GIGANT", "Erschaffe ein Loch mit 10 Milliarden Sonnenmassen",
         "So schwere Loecher haben schwache Gezeiten am Horizont. Man wuerde den Uebertritt kaum spueren."},
        {"winzling", "WINZLING", "Schrumpfe das Loch auf hoechstens 3 Sonnenmassen",
         "Kleine Loecher haben die staerksten Gezeiten. Hier waerst du lange vor dem Horizont zerrissen."},
        {"reise", "GROSSE REISE", "Besuche alle sechs Objekte (1 bis 6)",
         "Vom Zentrum der Milchstrasse bis zu M87*, dem ersten Schwarzen Loch auf einem Foto."},
        {"foto", "BEWEISFOTO", "Halte die Zeit an (Leertaste) und mache ein Bild (P)",
         "Das erste echte Foto eines Schwarzen Lochs entstand 2019 mit Teleskopen auf der ganzen Erde."}};
    return list;
}

bool Research::fulfilled(u32 index, const ResearchState& state) const {
    const f64 fromPole = minValue(state.inclinationDegrees, 180.0 - state.inclinationDegrees);
    switch (index) {
        case 0: return state.radiusRadii < 15.0;
        case 1: return state.starTorn && state.starSwallowed >= 3;
        case 2: return fromPole < 18.0;
        case 3: return fromPole > 87.0 && state.radiusRadii < 60.0;
        case 4: return state.timeDilation > 0.0 && state.timeDilation <= 0.5;
        case 5: return state.spin < 0.02;
        case 6: return state.spin >= 0.99;
        case 7: return state.jetStrength >= 3.0 && fromPole < 55.0;
        case 8: return state.massSolar >= 1.0e10;
        case 9: return state.massSolar <= 3.0;
        case 10: return visited == 63u;
        case 11: return state.photographed;
        default: return false;
    }
}

i32 Research::examine(const ResearchState& state, f64 stepSeconds) {
    visited |= 1u << (state.presetIndex % 6u);
    for (u32 index = 0; index < done.size(); ++index) {
        if (done[index]) continue;
        const bool instant = index == 1 || index >= 10;
        if (!fulfilled(index, state)) {
            held[index] = maxValue(held[index] - stepSeconds, 0.0);
            continue;
        }
        held[index] += instant ? kHoldSeconds : stepSeconds;
        if (held[index] < kHoldSeconds) continue;
        done[index] = true;
        save();
        return static_cast<i32>(index);
    }
    return -1;
}

u32 Research::solvedCount() const {
    u32 count = 0;
    for (bool entry : done) count += entry ? 1u : 0u;
    return count;
}

const char* Research::rank() const {
    const u32 count = solvedCount();
    if (count >= 12) return "HERR DER GRAVITATION";
    if (count >= 9) return "ASTROPHYSIK-PROFI";
    if (count >= 6) return "FORSCHUNGSLEITUNG";
    if (count >= 3) return "ENTDECKER-RANG";
    return "STERNGUCKER-RANG";
}

std::string Research::serialize() const {
    std::string text = "besucht " + std::to_string(visited) + "\n";
    for (u32 index = 0; index < done.size(); ++index) {
        if (done[index]) text += std::string("geloest ") + goals()[index].identifier + "\n";
    }
    return text;
}

void Research::restore(const std::string& text) {
    std::istringstream stream(text);
    std::string key;
    std::string value;
    while (stream >> key >> value) {
        if (key == "besucht") {
            visited = static_cast<u32>(std::strtoul(value.c_str(), nullptr, 10)) & 63u;
        } else if (key == "geloest") {
            for (u32 index = 0; index < done.size(); ++index) {
                if (value == goals()[index].identifier) done[index] = true;
            }
        }
    }
}

void Research::load(const std::string& path) {
    storage = path;
    if (!FileSystem::exists(path)) return;
    const Result<std::string> text = FileSystem::readText(path);
    if (text.ok()) restore(text.value());
}

void Research::save() const {
    if (storage.empty()) return;
    const std::string text = serialize();
    FileSystem::writeAtomic(storage, text.data(), text.size());
}

}
