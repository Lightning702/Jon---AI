#include "AetheriaGame.h"
#include "../core/FileSystem.h"
#include "../core/Log.h"

#include <sstream>

using namespace em;
using namespace echo;

namespace aeth {

namespace {

const char* kSaveFile = "saves/aetheria.txt";
const int kUpgradeMax = 5;

struct UpgradeDef {
    const char* name;
    const char* effect;
    int price;
};

const UpgradeDef kUpgrades[3] = {
    { "Klinge schärfen", "mehr Schaden", 45 },
    { "Wams verstärken", "mehr Leben", 55 },
    { "Stiefel besohlen", "schneller laufen", 40 }
};

}

int AetheriaGame::lightCount() const {
    int n = 0;
    for (int v = 0; v < (int)land.settlements().size(); v++) {
        for (const Quest& q : quests.all()) {
            if (q.village == v && q.state == QUEST_DONE) { n++; break; }
        }
    }
    return n;
}

int AetheriaGame::lightNeeded() const {
    return std::max(1, std::min(5, (int)land.settlements().size()));
}

int AetheriaGame::lightShrine() const {
    int best = -1;
    float bestD = 1e18f;
    const std::vector<Landmark>& marks = land.landmarks();
    for (int i = 0; i < (int)marks.size(); i++) {
        float d = marks[(size_t)i].kind == 0 ? distanceSq(marks[(size_t)i].position, land.spawnPoint()) : 1e17f;
        if (d < bestD) { bestD = d; best = i; }
    }
    return best;
}

bool AetheriaGame::atLightShrine() const {
    int i = lightShrine();
    if (i < 0 || lightReturned || lightCount() < lightNeeded()) return false;
    const Vec3& p = land.landmarks()[(size_t)i].position;
    return distance(Vec2(p.x, p.z), Vec2(position.x, position.z)) < 4.5f;
}

void AetheriaGame::returnLight() {
    lightReturned = true;
    hero.grantXp(600);
    hero.gold += 300;
    land.clock().timeOfDay = 0.27f;
    regionToast = "Das Erste Licht brennt wieder";
    regionToastTimer = 9.0f;
    say(land.landmarks()[(size_t)lightShrine()].name,
        "Fünf Dörfer haben dir vertraut, und jedes gab dir ein Stück vom Licht. "
        "Jetzt brennt es wieder für alle. Diese Welt kennt nun deinen Namen.");
    speechTimer = 16.0f;
    addToast("Geschichte abgeschlossen   +600 XP  +300 Gold");
    audio->play2D(SFX_ELEVATOR_DING, 0.45f, 0.75f);
    audio->play2D(SFX_PICKUP, 0.45f, 0.6f);
    saveRun();
}

int AetheriaGame::nextUpgrade() const {
    int best = -1;
    for (int i = 0; i < 3; i++) {
        if (upgrades[i] >= kUpgradeMax) continue;
        if (best < 0 || upgradePrice(i) < upgradePrice(best)) best = i;
    }
    return best;
}

int AetheriaGame::upgradePrice(int index) const {
    return kUpgrades[clampi(index, 0, 2)].price * (upgrades[clampi(index, 0, 2)] + 1);
}

std::string AetheriaGame::shopPrompt() const {
    int i = nextUpgrade();
    if (i < 0) return "Marktstand  -  du hast schon alles";
    char buf[160];
    if (hero.gold < upgradePrice(i)) {
        std::snprintf(buf, sizeof(buf), "Marktstand  -  %s kostet %d Gold, dir fehlen %d", kUpgrades[i].name, upgradePrice(i), upgradePrice(i) - hero.gold);
    } else {
        std::snprintf(buf, sizeof(buf), "E   Marktstand  -  %s, %s   %d Gold", kUpgrades[i].name, kUpgrades[i].effect, upgradePrice(i));
    }
    return buf;
}

bool AetheriaGame::buyUpgrade() {
    int i = nextUpgrade();
    if (i < 0 || hero.gold < upgradePrice(i)) return false;
    hero.gold -= upgradePrice(i);
    upgrades[i]++;
    if (i == 1) {
        hero.maxHealth += 20.0f;
        hero.health = std::min(hero.maxHealth, hero.health + 20.0f);
    }
    char buf[120];
    std::snprintf(buf, sizeof(buf), "%s   Stufe %d von %d", kUpgrades[i].name, upgrades[i], kUpgradeMax);
    addToast(buf);
    audio->play2D(SFX_PICKUP, 0.40f, 1.2f);
    saveRun();
    return true;
}

void AetheriaGame::saveRun() {
    if (!runStarted || !worldReady || coop.inSession()) return;
    std::ostringstream o;
    o << "aetheria 1\n";
    o << "welt " << worldSeedValue << "\n";
    o << "ort " << position.x << " " << position.y << " " << position.z << " " << yaw << "\n";
    o << "zeit " << land.clock().timeOfDay << "\n";
    o << "held " << hero.level << " " << hero.xp << " " << hero.xpNext << " " << hero.health << " " << hero.maxHealth << " "
      << hero.stamina << " " << hero.maxStamina << " " << hero.mana << " " << hero.maxMana << " "
      << hero.gold << " " << hero.discovered << " " << hero.kills << " " << hero.gathered << "\n";
    o << "ausbau " << upgrades[0] << " " << upgrades[1] << " " << upgrades[2] << "\n";
    o << "licht " << (lightReturned ? 1 : 0) << "\n";
    o << "beutel";
    for (int i = 0; i < FLORA_COUNT; i++) o << " " << satchel[i];
    o << "\ndoerfer";
    for (const Settlement& s : land.settlements()) o << " " << (s.visited ? 1 : 0);
    o << "\norte";
    for (const Landmark& l : land.landmarks()) o << " " << (l.found ? 1 : 0);
    o << "\nauftraege " << quests.count();
    for (const Quest& q : quests.all()) o << " " << q.state << " " << q.progress;
    o << "\nverfolgt " << quests.trackedIndex() << "\nende\n";
    fs::makeDir(fs::resolve("saves"));
    std::string path = fs::resolve(kSaveFile);
    if (!fs::writeText(path, o.str())) LOG_WARN("AETHERIA save failed");
}

bool AetheriaGame::hasSave() const {
    std::string text;
    if (!fs::readText(fs::resolve(kSaveFile), text)) return false;
    return text.rfind("aetheria 1", 0) == 0 && text.find("\nende") != std::string::npos;
}

bool AetheriaGame::loadRun() {
    std::string text;
    if (!hasSave() || !fs::readText(fs::resolve(kSaveFile), text)) return false;

    std::istringstream lines(text);
    std::string line;
    bool worldMatches = false;
    while (std::getline(lines, line)) {
        std::istringstream in(line);
        std::string key;
        in >> key;
        if (key == "welt") {
            u64 seed = 0;
            in >> seed;
            worldMatches = seed == worldSeedValue;
        }
    }
    if (!worldMatches) return false;

    startRun();
    std::istringstream again(text);
    while (std::getline(again, line)) {
        std::istringstream in(line);
        std::string key;
        in >> key;
        if (key == "ort") {
            Vec3 p;
            float a = 0;
            if (in >> p.x >> p.y >> p.z >> a && land.terrain().inBounds(p.x, p.z)) {
                position = p;
                position.y = std::max(p.y, land.groundHeight(p.x, p.z));
                yaw = a;
            }
        } else if (key == "zeit") {
            float t = 0;
            if (in >> t) land.clock().timeOfDay = fractf(t);
        } else if (key == "held") {
            Traveller t;
            if (in >> t.level >> t.xp >> t.xpNext >> t.health >> t.maxHealth >> t.stamina >> t.maxStamina >> t.mana >> t.maxMana >>
                t.gold >> t.discovered >> t.kills >> t.gathered) hero = t;
            hero.health = clampf(hero.health, 1.0f, hero.maxHealth);
        } else if (key == "ausbau") {
            for (int i = 0; i < 3; i++) if (!(in >> upgrades[i])) upgrades[i] = 0;
            for (int i = 0; i < 3; i++) upgrades[i] = clampi(upgrades[i], 0, kUpgradeMax);
        } else if (key == "licht") {
            int v = 0;
            in >> v;
            lightReturned = v != 0;
        } else if (key == "beutel") {
            for (int i = 0; i < FLORA_COUNT; i++) if (!(in >> satchel[i])) satchel[i] = 0;
        } else if (key == "doerfer") {
            int v = 0;
            for (Settlement& s : land.settlements()) if (in >> v) s.visited = v != 0;
        } else if (key == "orte") {
            int v = 0;
            for (Landmark& l : land.landmarks()) if (in >> v) l.found = v != 0;
        } else if (key == "auftraege") {
            int n = 0;
            in >> n;
            if (n == quests.count()) {
                for (int i = 0; i < n; i++) {
                    int state = 0, progress = 0;
                    if (in >> state >> progress) quests.restore(i, state, progress);
                }
            }
        } else if (key == "verfolgt") {
            int v = -1;
            in >> v;
            quests.setTracked(v >= 0 && v < quests.count() ? v : -1);
        }
    }
    rebuildMarkers();
    refreshObjective();
    toasts.clear();
    addToast("Willkommen zurück");
    return true;
}

int AetheriaGame::selfTest() {
    int bad = 0, total = 0;
    auto check = [&](bool ok, const char* what) {
        total++;
        if (!ok) { bad++; LOG_WARN("PRUEFUNG FEHLER: %s", what); }
    };
    std::string path = fs::resolve(kSaveFile), before;
    bool had = fs::readText(path, before);

    beginRun();
    check((int)land.settlements().size() >= 3, "genug Dörfer");
    check(lightShrine() >= 0, "Schrein vorhanden");
    check(land.stallCount() > 0, "Marktstände vorhanden");
    check(lightCount() == 0 && !atLightShrine(), "Licht beginnt leer");
    check(objectiveValid, "von Anfang an ein Ziel");

    for (int v = 0; v < (int)land.settlements().size(); v++) {
        quests.revealVillage(v);
        int i = quests.offeredFor(v);
        check(i >= 0, "Dorf hat Auftrag");
        if (i < 0) continue;
        quests.accept(i);
        quests.at(i).progress = quests.at(i).needed;
        quests.at(i).state = QUEST_READY;
        check(quests.complete(i), "Auftrag abschliessbar");
    }
    check(lightCount() >= lightNeeded(), "Lichtsplitter gesammelt");
    quests.setTracked(-1);
    refreshObjective();
    int s = lightShrine();
    check(objectiveValid && distance(objectivePos, land.landmarks()[(size_t)s].position) < 1.0f, "Ziel zeigt zum Schrein");
    position = land.landmarks()[(size_t)s].position + Vec3(1.0f, 0, 0);
    check(atLightShrine(), "Schrein erkennt das Licht");
    int gold = hero.gold;
    returnLight();
    check(lightReturned && hero.gold == gold + 300 && !atLightShrine(), "Ende erreicht");

    float life = hero.maxHealth;
    hero.gold = 5000;
    int bought = 0;
    while (buyUpgrade()) bought++;
    check(bought == 15 && hero.gold >= 0, "Ausbau begrenzt");
    check(hero.maxHealth > life + 99.0f, "Leben gewachsen");

    hero.gold = 777;
    position = land.spawnPoint();
    saveRun();
    int done = quests.completedCount();
    beginRun();
    check(hero.gold == 0 && !lightReturned && upgrades[0] == 0, "Neues Abenteuer ist leer");
    check(loadRun(), "Laden möglich");
    check(hero.gold == 777 && lightReturned && upgrades[0] == 5, "Spielstand vollständig");
    check(quests.completedCount() == done && lightCount() >= lightNeeded(), "Aufträge geladen");

    int wrong = 0;
    for (int i = 0; i < 400; i++) {
        Vec3 p = land.spawnPoint() + Vec3((float)(i % 20) - 10.0f, 0, (float)(i / 20) - 10.0f);
        Vec3 r = land.resolveMovement(p, p, 0.42f);
        if (!std::isfinite(r.x) || !std::isfinite(r.z)) wrong++;
    }
    check(wrong == 0, "Bewegung bleibt endlich");

    if (had) fs::writeText(path, before);
    else fs::removeFile(path);
    LOG_INFO("AETHERIA Pruefung: %d Pruefungen, %d Fehler", total, bad);
    return bad;
}

}
