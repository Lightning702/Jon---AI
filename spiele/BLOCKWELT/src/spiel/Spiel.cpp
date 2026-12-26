#include "Spiel.hpp"

#include <algorithm>
#include <cstdio>

#include "fw/Protokoll.hpp"
#include "fw/Werkzeug.hpp"

namespace blockwelt {

using namespace fw;

const unsigned char TASCHE[17] = {GRAS,  ERDE,   STEIN, SAND,  SANDSTEIN, BRUCHSTEIN, BRETT,      ZIEGEL, GLAS,
                                  STAMM, LAUB,   SCHNEE, KAKTUS, WASSER,  ENDERPERLE, TNT,        STERNSTEIN};

const Bauwerk BAUWERKE[5] = {Bauwerk::Haus, Bauwerk::Turm, Bauwerk::Bruecke, Bauwerk::Baum, Bauwerk::Leuchtfeuer};

namespace {

constexpr float ZUENDZEIT = 2.6f;
constexpr float SPRENGWEITE = 3.4f;
constexpr float FINALE = 16.0f;

std::string speicherPfad() { return ordnerNeben("saves\\blockwelt.txt"); }

std::string einstellungsPfad() { return ordnerNeben("saves\\einstellungen.txt"); }

std::string modellPfad() {
    std::string neben = ordnerNeben("modelle\\blockwelt.fwm");
    return neben;
}

float streuung(float von, float bis) {
    static unsigned stand = 4711u;
    stand = stand * 1664525u + 1013904223u;
    return mische(von, bis, static_cast<float>((stand >> 8) & 0xffffu) / 65536.0f);
}

Vec3 linear(Vec3 f) { return Vec3(std::pow(f.x, 2.2f), std::pow(f.y, 2.2f), std::pow(f.z, 2.2f)); }

}

bool Spiel::starten(const Startwerte& werte) {
    start = werte;
    tageszeit = werte.tageszeit;

    FensterWunsch wunsch;
    wunsch.titel = "Blockwelt";
    wunsch.breite = werte.breite;
    wunsch.hoehe = werte.hoehe;
    wunsch.vollbild = werte.vollbild;
    wunsch.vsync = werte.bilder == 0;
    if (!fenster.oeffnen(wunsch)) return false;

    const char* renderer = reinterpret_cast<const char*>(glGetString(GL_RENDERER));
    std::string kennung = renderer ? renderer : "";
    int stufe = werte.qualitaet;
    if (stufe < 0) {
        bool schwach = kennung.find("Intel") != std::string::npos || kennung.find("UHD") != std::string::npos;
        stufe = schwach ? 1 : 2;
    }
    radius = stufe >= 2 ? 11 : (stufe == 1 ? 7 : 5);
    sichtweite = static_cast<float>(radius * CHUNK);

    if (!maler.erstellen(stufe)) return false;
    if (!himmel.erstellen()) {
        warnung("Der Himmelshader liess sich nicht bauen");
        return false;
    }
    if (!atlas.erstellen()) {
        warnung("Die Texturen liessen sich nicht anlegen");
        return false;
    }
    maler.kacheln(atlas.kennung());
    if (!schrift.erstellen("Segoe UI", 17, true)) warnung("Die Schrift liess sich nicht laden");
    if (!titel.erstellen("Georgia", 40, true)) warnung("Die Titelschrift liess sich nicht laden");
    if (!modelle.laden(modellPfad())) warnung("Die Modelle fehlen: %s", modellPfad().c_str());

    ordnerAnlegen(ordnerNeben("saves"));
    welt.beginnen(werte.saat);
    jon.erstellen();
    netzeBauen();
    koop.anlegen("blockwelt", "Blockbauer");

    if (werte.bilder == 0) einstellungenLaden();
    spielerAbsetzen();
    if (!werte.frisch) standLaden();
    if (werte.kristalle >= 0) reise.lesen("kristalle " + std::to_string(werte.kristalle));
    if (werte.schrein >= 0) {
        const Bauplan& plan = welt.plan();
        Vec3 dort(static_cast<float>(plan.feuerX), static_cast<float>(plan.feuerY), static_cast<float>(plan.feuerZ));
        if (werte.schrein < SCHREINE) {
            const Schrein& s = plan.schreine[static_cast<size_t>(werte.schrein)];
            dort = Vec3(static_cast<float>(s.x), static_cast<float>(s.y), static_cast<float>(s.z));
        }
        dort += Vec3(0.5f, 1.05f, werte.schrein == 5 ? 11.5f : 14.5f);
        welt.umgebungPflegen(dort, 2, 64, 0);
        dort.y = static_cast<float>(welt.hoeheBei(static_cast<int>(std::floor(dort.x)), static_cast<int>(std::floor(dort.z)))) + 1.05f;
        spieler.setzen(dort);
        spieler.blickSetzen(PI, 0.05f);
    }
    if (werte.blickGesetzt) spieler.blickSetzen(werte.gierung, werte.neigung);
    jon.setzen(spieler.auge() + Vec3(1.5f, 0.0f, 0.0f));

    if (werte.bilder == 0) {
        tonAn = ton.starten();
        if (tonAn) {
            ton.lautstaerke(lautstaerke);
            ton.stimmung(0.22f, 0.1f);
        }
    }
    anzeigeAn = !werte.ohneAnzeige;
    if (werte.schnellstart) titelOffen = false;
    if (werte.sofortBau >= 0) bauwerkWaehlen(werte.sofortBau);
    if (!werte.koopWunsch.empty()) {
        titelOffen = false;
        if (werte.koopWunsch == "host") {
            koop.gastgeben(welt.saat(), spieler.fuesse());
        } else {
            koop.beitreten(werte.koopWunsch);
        }
        koopSchirm.oeffnen();
    }
    if (werte.bilder > 0) welt.umgebungPflegen(spieler.fuesse(), radius, 4096, 4096);
    notiz("Welt bereit, Saat %u, Sichtweite %d Felder, Stufe %d, %zu Modelle, %s", welt.saat(), radius, stufe,
          modelle.zahl(), kennung.c_str());
    return true;
}

void Spiel::netzeBauen() {
    {
        Bauer bauer;
        const float r = 0.503f;
        const Vec3 farbe(0.02f, 0.02f, 0.03f);
        const float d = 0.014f;
        for (int achse = 0; achse < 3; ++achse) {
            for (int i = 0; i < 4; ++i) {
                float a = (i & 1) ? r : -r;
                float b = (i & 2) ? r : -r;
                Vec3 halb = achse == 0 ? Vec3(r, d, d) : (achse == 1 ? Vec3(d, r, d) : Vec3(d, d, r));
                Vec3 mitte = achse == 0 ? Vec3(0.0f, a, b) : (achse == 1 ? Vec3(a, 0.0f, b) : Vec3(a, b, 0.0f));
                bauer.quader(mitte, halb, farbe);
            }
        }
        rahmen.hochladen(bauer);
    }
    {
        Bauer bauer;
        bauer.kugel(Vec3(0.0f, 0.0f, 0.0f), Vec3(0.16f, 0.16f, 0.16f), Vec3(0.2f, 0.86f, 0.74f), 16, 24, 0.9f);
        kugel.hochladen(bauer);
    }
    {
        Bauer bauer;
        bauer.quader(Vec3(0.0f, 0.0f, 0.0f), Vec3(0.5f, 0.5f, 0.5f), Vec3(1.0f, 1.0f, 1.0f));
        splitter.hochladen(bauer);
    }
    {
        Bauer bauer;
        bauer.roehre(Vec3(0.0f, 0.0f, 0.0f), 1.0f, 1.0f, 1.0f, Vec3(1.0f, 1.0f, 1.0f), 20);
        strahl.hochladen(bauer);
    }
    const Vec3 seiten[6][3] = {{Vec3(0, 1, 0), Vec3(1, 0, 0), Vec3(0, 0, -1)}, {Vec3(0, -1, 0), Vec3(1, 0, 0), Vec3(0, 0, 1)},
                               {Vec3(0, 0, 1), Vec3(1, 0, 0), Vec3(0, 1, 0)},  {Vec3(0, 0, -1), Vec3(-1, 0, 0), Vec3(0, 1, 0)},
                               {Vec3(1, 0, 0), Vec3(0, 0, -1), Vec3(0, 1, 0)}, {Vec3(-1, 0, 0), Vec3(0, 0, 1), Vec3(0, 1, 0)}};
    for (int id = 1; id < BLOCK_ANZAHL; ++id) {
        Bauer bauer;
        const Blockart& art = blockart(static_cast<unsigned char>(id));
        for (int s = 0; s < 6; ++s) {
            int kachel = s == 0 ? art.oben : (s == 1 ? art.unten : art.seite);
            const float ux[4] = {0.0f, 1.0f, 1.0f, 0.0f};
            const float uy[4] = {0.0f, 0.0f, 1.0f, 1.0f};
            for (int k : {0, 1, 2, 0, 2, 3}) {
                Vec3 p = seiten[s][0] * 0.5f + seiten[s][1] * (ux[k] - 0.5f) + seiten[s][2] * (uy[k] - 0.5f);
                bauer.ecke(p, seiten[s][0], Vec3(1.0f, 1.0f, 1.0f), 0.0f, Atlas::bildpunkt(kachel, ux[k], 1.0f - uy[k]));
            }
        }
        blockbild[id].hochladen(bauer);
    }
}

void Spiel::spielerAbsetzen() {
    const Bauplan& plan = welt.plan();
    int x = plan.startX;
    int z = plan.startZ;
    welt.umgebungPflegen(Vec3(static_cast<float>(x), 0.0f, static_cast<float>(z)), 1, 64, 0);
    int boden = welt.hoeheBei(x, z);
    spieler.setzen(Vec3(static_cast<float>(x) + 0.5f, static_cast<float>(boden) + 1.05f, static_cast<float>(z) + 0.5f));
    spieler.blickSetzen(std::atan2(static_cast<float>(plan.feuerX - x), static_cast<float>(plan.feuerZ - z)), -0.05f);
}

void Spiel::standLaden() {
    std::string inhalt = leseText(speicherPfad());
    if (inhalt.empty() || !welt.laden(speicherPfad())) return;
    reise.lesen(inhalt);
    spielerAbsetzen();
    for (const std::string& roh : zerlegen(inhalt, '\n')) {
        std::string zeile = putzen(roh);
        float x = 0.0f;
        float y = 0.0f;
        float z = 0.0f;
        float g = 0.0f;
        float n = 0.0f;
        if (std::sscanf(zeile.c_str(), "ort %f %f %f %f %f", &x, &y, &z, &g, &n) == 5) {
            welt.umgebungPflegen(Vec3(x, y, z), 1, 64, 0);
            spieler.setzen(Vec3(x, klemme(y, 1.0f, static_cast<float>(HOEHE + 40)), z));
            spieler.blickSetzen(g, n);
        }
        if (std::sscanf(zeile.c_str(), "uhr %f", &x) == 1) tageszeit = klemme(x, 0.0f, 1.0f);
    }
    notiz("Gespeicherte Welt geladen, Saat %u, %zu Aenderungen, %d Kristalle", welt.saat(), welt.aenderungen(), reise.gefundenZahl());
}

void Spiel::standSichern() {
    if (gastwelt || start.bilder > 0) return;
    Vec3 f = spieler.fuesse();
    char zeile[160];
    std::snprintf(zeile, sizeof(zeile), "ort %.2f %.2f %.2f %.3f %.3f\nuhr %.4f\n", f.x, f.y, f.z, spieler.gierung(),
                  spieler.neigung(), tageszeit);
    if (!welt.speichern(speicherPfad(), reise.sichern() + zeile)) meldungSetzen("Die Welt konnte nicht gespeichert werden", 5.0f);
}

void Spiel::sichtSetzen(int felder) {
    radius = std::clamp(felder, 4, 16);
    sichtweite = static_cast<float>(radius * CHUNK);
}

void Spiel::einstellungenLaden() {
    for (const std::string& roh : zerlegen(leseText(einstellungsPfad()), '\n')) {
        std::string zeile = putzen(roh);
        float wert = 0.0f;
        if (std::sscanf(zeile.c_str(), "maus %f", &wert) == 1) spieler.mausstufeSetzen(wert);
        if (std::sscanf(zeile.c_str(), "sicht %f", &wert) == 1) sichtSetzen(static_cast<int>(std::lround(wert)));
        if (std::sscanf(zeile.c_str(), "ton %f", &wert) == 1) lautstaerke = klemme(wert, 0.0f, 1.0f);
    }
}

void Spiel::einstellungenSichern() {
    if (start.bilder > 0) return;
    char text[96];
    std::snprintf(text, sizeof(text), "maus %.2f\nsicht %d\nton %.2f\n", spieler.mausstufe(), radius, lautstaerke);
    schreibeText(einstellungsPfad(), text);
}

Reglerort Spiel::pausentafel() const {
    const float zeile = schrift.zeilenhoehe();
    Reglerort t;
    t.breite = 640.0f;
    t.hoehe = zeile * 19.6f + 40.0f;
    t.x = static_cast<float>(fenster.breite()) * 0.5f - t.breite * 0.5f;
    t.y = static_cast<float>(fenster.hoehe()) * 0.5f - t.hoehe * 0.5f;
    return t;
}

Reglerort Spiel::reglerort(int nummer) const {
    const float zeile = schrift.zeilenhoehe();
    Reglerort t = pausentafel();
    Reglerort r;
    r.x = t.x + 270.0f;
    r.y = t.y + 24.0f + zeile * (1.9f + static_cast<float>(nummer) * 1.35f);
    r.breite = 250.0f;
    r.hoehe = zeile * 1.25f;
    return r;
}

float Spiel::reglerwert(int nummer) const {
    if (nummer == 0) return (spieler.mausstufe() - 0.2f) / 2.8f;
    if (nummer == 1) return static_cast<float>(radius - 4) / 12.0f;
    return lautstaerke;
}

void Spiel::reglerSetzen(int nummer, float anteil) {
    anteil = klemme(anteil, 0.0f, 1.0f);
    if (nummer == 0) spieler.mausstufeSetzen(std::round((0.2f + anteil * 2.8f) * 20.0f) / 20.0f);
    if (nummer == 1) sichtSetzen(4 + static_cast<int>(std::lround(anteil * 12.0f)));
    if (nummer == 2) {
        lautstaerke = anteil;
        if (tonAn) ton.lautstaerke(lautstaerke);
    }
}

void Spiel::reglerSchritt() {
    Vec2 zeiger = fenster.mausOrt();
    if (fenster.mausGedrueckt(Maustaste::Links)) {
        for (int i = 0; i < REGLER; ++i) {
            Reglerort r = reglerort(i);
            if (zeiger.x >= r.x - 12.0f && zeiger.x <= r.x + r.breite + 12.0f && zeiger.y >= r.y && zeiger.y <= r.y + r.hoehe) reglerAktiv = i;
        }
    }
    if (reglerAktiv < 0) return;
    Reglerort r = reglerort(reglerAktiv);
    reglerSetzen(reglerAktiv, (zeiger.x - r.x) / r.breite);
    if (!fenster.maus(Maustaste::Links)) {
        reglerAktiv = -1;
        einstellungenSichern();
    }
}

void Spiel::beenden() {
    standSichern();
    koop.verlassen();
    koop.beenden();
    ton.stoppen();
    jon.freigeben();
    rahmen.freigeben();
    kugel.freigeben();
    splitter.freigeben();
    strahl.freigeben();
    for (Netz& netz : blockbild) netz.freigeben();
    modelle.freigeben();
    welt.freigeben();
    atlas.freigeben();
    schrift.freigeben();
    titel.freigeben();
    himmel.freigeben();
    maler.freigeben();
    fenster.schliessen();
}

void Spiel::meldungSetzen(const std::string& text, float dauer) {
    meldung = text;
    meldungZeit = dauer;
}

void Spiel::karteZeigen(const std::string& kopf, const std::string& zeile, const std::string& text, Vec3 farbe) {
    karteTitel = kopf;
    karteZeile = zeile;
    karteText = text;
    karteFarbe = farbe;
    karteZeit = 7.5f;
}

void Spiel::handWechseln(int schritt) {
    const int zahl = taschenzahl();
    handFach = (handFach + schritt % zahl + zahl) % zahl;
}

void Spiel::bauwerkWaehlen(int nummer) {
    if (nummer < 0 || nummer > 4) return;
    jon.auftrag(BAUWERKE[nummer], welt, spieler.fuesse(), spieler.gierung());
    menueOffen = false;
    if (tonAn) ton.ereignis(Klang::Freude, 0.7f);
}

void Spiel::blockAendern(int x, int y, int z, unsigned char id) {
    welt.setzeBlock(x, y, z, id);
    if (koop.spielt()) post.push_back({x, y, z, id});
}

void Spiel::broesel(int x, int y, int z, unsigned char id, int zahl) {
    if (kruemel.size() > 900) return;
    Vec3 farbe = linear(kachelfarbe(id));
    for (int i = 0; i < zahl; ++i) {
        Kruemel k;
        k.ort = Vec3(static_cast<float>(x) + streuung(0.1f, 0.9f), static_cast<float>(y) + streuung(0.1f, 0.9f), static_cast<float>(z) + streuung(0.1f, 0.9f));
        k.fahrt = Vec3(streuung(-1.8f, 1.8f), streuung(0.8f, 4.2f), streuung(-1.8f, 1.8f));
        k.farbe = farbe * streuung(0.6f, 1.15f);
        k.dauer = k.rest = streuung(0.4f, 0.9f);
        k.mass = streuung(0.05f, 0.13f);
        kruemel.push_back(k);
    }
}

void Spiel::feuerwerk(Vec3 ort, Vec3 farbe, int zahl) {
    for (int i = 0; i < zahl && kruemel.size() < 1400; ++i) {
        float w = streuung(0.0f, TAU);
        float h = streuung(-1.0f, 1.0f);
        float r = std::sqrt(1.0f - h * h);
        Kruemel k;
        k.ort = ort;
        k.fahrt = Vec3(std::cos(w) * r, h, std::sin(w) * r) * streuung(6.0f, 9.0f);
        k.farbe = mische(linear(farbe), Vec3(1.0f, 1.0f, 1.0f), streuung(0.0f, 0.35f));
        k.dauer = k.rest = streuung(1.0f, 1.9f);
        k.mass = streuung(0.1f, 0.2f);
        k.gluehen = 3.2f;
        k.schwere = 3.5f;
        kruemel.push_back(k);
    }
}

void Spiel::zuenden(int x, int y, int z) {
    for (const Zuender& alt : zuender) {
        if (alt.x == x && alt.y == y && alt.z == z) return;
    }
    zuender.push_back({x, y, z, ZUENDZEIT * (zuender.empty() ? 1.0f : 0.25f)});
    if (tonAn) ton.ereignis(Klang::Glocke, 0.5f);
}

void Spiel::sprengen(int x, int y, int z) {
    const int weite = static_cast<int>(SPRENGWEITE) + 1;
    for (int dy = -weite; dy <= weite; ++dy) {
        for (int dz = -weite; dz <= weite; ++dz) {
            for (int dx = -weite; dx <= weite; ++dx) {
                float abstand = std::sqrt(static_cast<float>(dx * dx + dy * dy + dz * dz));
                if (abstand > SPRENGWEITE) continue;
                unsigned char id = welt.block(x + dx, y + dy, z + dz);
                if (id == LUFT || id == WASSER || y + dy <= 0) continue;
                if (id == TNT && !(dx == 0 && dy == 0 && dz == 0)) {
                    zuenden(x + dx, y + dy, z + dz);
                    continue;
                }
                if (streuung(0.0f, 1.0f) < 0.5f) broesel(x + dx, y + dy, z + dz, id, 2);
                blockAendern(x + dx, y + dy, z + dz, LUFT);
            }
        }
    }
    Vec3 mitte(static_cast<float>(x) + 0.5f, static_cast<float>(y) + 0.5f, static_cast<float>(z) + 0.5f);
    for (int i = 0; i < 60; ++i) {
        Kruemel k;
        k.ort = mitte;
        k.fahrt = Vec3(streuung(-1.0f, 1.0f), streuung(-0.3f, 1.2f), streuung(-1.0f, 1.0f)) * streuung(3.0f, 9.0f);
        k.farbe = Vec3(1.0f, streuung(0.25f, 0.6f), 0.08f);
        k.dauer = k.rest = streuung(0.25f, 0.6f);
        k.mass = streuung(0.2f, 0.55f);
        k.gluehen = 3.0f;
        k.schwere = -2.0f;
        kruemel.push_back(k);
    }
    blitz = klemme(0.9f - laenge(mitte - spieler.auge()) * 0.03f, 0.1f, 0.8f);
    if (tonAn) ton.ereignis(Klang::Hammer, 1.5f);
}

void Spiel::perleWerfen() {
    perle.ort = spieler.auge();
    perle.fahrt = normiert(spieler.blick()) * reise.wurf();
    perle.alter = 0.0f;
    perle.fliegt = true;
    schlag = 1.0f;
    if (tonAn) ton.ereignis(Klang::Platsch, 0.6f);
}

void Spiel::abbauen() {
    schlag = 1.0f;
    if (!ziel.getroffen) return;
    if (ziel.block == TNT) {
        zuenden(ziel.x, ziel.y, ziel.z);
        meldungSetzen("Es zischt. Geh lieber ein Stück weg.", 2.2f);
        return;
    }
    bool gross = reise.raeumt() && fenster.taste(VK_SHIFT);
    int weite = gross ? 1 : 0;
    for (int dy = -weite; dy <= weite; ++dy) {
        for (int dz = -weite; dz <= weite; ++dz) {
            for (int dx = -weite; dx <= weite; ++dx) {
                int y = ziel.y + dy;
                unsigned char id = welt.block(ziel.x + dx, y, ziel.z + dz);
                if (y <= 0 || id == LUFT || id == WASSER || id == TNT) continue;
                broesel(ziel.x + dx, y, ziel.z + dz, id, gross ? 5 : 14);
                blockAendern(ziel.x + dx, y, ziel.z + dz, LUFT);
            }
        }
    }
    if (tonAn) ton.ereignis(Klang::Hammer, gross ? 1.2f : 0.8f);
}

void Spiel::setzen() {
    unsigned char hand = TASCHE[handFach];
    if (hand == ENDERPERLE) {
        perleWerfen();
        return;
    }
    if (!ziel.getroffen) return;
    Vec3 fuss = spieler.fuesse();
    auto beruehrt = [&](float ort, int block, float vor, float nach) {
        return ort + nach > static_cast<float>(block) && ort - vor < static_cast<float>(block + 1);
    };
    bool imWeg = istFest(hand) && beruehrt(fuss.x, ziel.vorX, 0.3f, 0.3f) && beruehrt(fuss.z, ziel.vorZ, 0.3f, 0.3f) &&
                 beruehrt(fuss.y, ziel.vorY, -0.02f, 1.76f);
    if (imWeg) return;
    schlag = 1.0f;
    blockAendern(ziel.vorX, ziel.vorY, ziel.vorZ, hand);
    if (tonAn) ton.ereignis(Klang::Schritt, 0.6f);
}

void Spiel::eingabeLesen(float dt) {
    (void)dt;
    if (fenster.tasteGedrueckt(VK_F11)) fenster.vollbildUmschalten();
    if (titelOffen) {
        if (fenster.tasteGedrueckt(VK_ESCAPE)) fenster.schliessenAnfordern();
        if (fenster.mausGedrueckt(Maustaste::Links) || fenster.tasteGedrueckt(VK_SPACE) || fenster.tasteGedrueckt(VK_RETURN)) {
            titelOffen = false;
            fenster.mausFangen(true);
            if (reise.gefundenZahl() == 0) jon.sagen("Hallo! Siehst du den farbigen Lichtstrahl? Dort liegt der erste Sternkristall.", 9.0f);
            if (tonAn) ton.ereignis(Klang::Freude, 0.7f);
        }
        return;
    }
    if (fenster.tasteGedrueckt(VK_ESCAPE)) {
        if (koopSchirm.offen()) {
            koopSchirm.schliessen();
        } else if (menueOffen) {
            menueOffen = false;
        } else if (pauseOffen) {
            fenster.schliessenAnfordern();
        } else {
            pauseOffen = true;
            fenster.mausFangen(false);
            standSichern();
        }
    }
    if (koopSchirm.offen()) {
        koopSchirm.tasten(fenster, koop, welt.saat(), spieler.fuesse());
        return;
    }
    if (fenster.tasteGedrueckt('K')) {
        koopSchirm.oeffnen();
        fenster.mausFangen(false);
        menueOffen = false;
        return;
    }
    int mausschritt = (fenster.tasteGedrueckt(VK_OEM_PLUS) || fenster.tasteGedrueckt(VK_ADD) ? 1 : 0) -
                      (fenster.tasteGedrueckt(VK_OEM_MINUS) || fenster.tasteGedrueckt(VK_SUBTRACT) ? 1 : 0);
    if (mausschritt != 0) {
        spieler.mausstufeSetzen(spieler.mausstufe() + static_cast<float>(mausschritt) * 0.1f);
        einstellungenSichern();
        meldungSetzen("Mausempfindlichkeit " + std::to_string(static_cast<int>(std::lround(spieler.mausstufe() * 100.0f))) + " %", 1.8f);
    }
    if (fenster.tasteGedrueckt('H')) anzeigeAn = !anzeigeAn;
    if ((fenster.tasteGedrueckt(VK_F5) && radius > 4) || (fenster.tasteGedrueckt(VK_F6) && radius < 16)) {
        sichtSetzen(radius + (fenster.tasteGedrueckt(VK_F6) ? 1 : -1));
        einstellungenSichern();
        meldungSetzen("Sichtweite " + std::to_string(radius) + " Felder", 1.6f);
    }
    if (fenster.tasteGedrueckt('P')) {
        bildschirmfoto(ordnerNeben("blockwelt-bild.bmp"), fenster.breite(), fenster.hoehe());
        meldungSetzen("Bild gespeichert");
    }
    if (fenster.tasteGedrueckt('F')) {
        if (!spieler.fliegtGerade() && !reise.flugErlaubt(welt.plan(), spieler.fuesse())) {
            meldungSetzen("Am Schrein trägt dich die Luft nicht. Hier musst du bauen.", 3.0f);
        } else {
            spieler.fliegenUmschalten();
            meldungSetzen(spieler.fliegtGerade() ? "Flugmodus an" : "Flugmodus aus");
        }
    }
    if (fenster.tasteGedrueckt('T')) menueOffen = !menueOffen;
    if (menueOffen) {
        for (int i = 0; i < 5; ++i) {
            if (fenster.tasteGedrueckt('1' + i)) bauwerkWaehlen(i);
        }
        return;
    }

    for (int i = 0; i < 9; ++i) {
        if (fenster.tasteGedrueckt('1' + i)) handFach = i;
    }
    float rad = fenster.radBewegung();
    if (rad > 0.0f) handWechseln(-1);
    if (rad < 0.0f) handWechseln(1);

    if (start.bilder > 0) return;
    if (!fenster.mausGefangen()) {
        pauseOffen = true;
        reglerSchritt();
        Reglerort tafel = pausentafel();
        Vec2 zeiger = fenster.mausOrt();
        bool aufTafel = zeiger.x > tafel.x && zeiger.x < tafel.x + tafel.breite && zeiger.y > tafel.y &&
                        zeiger.y < reglerort(REGLER - 1).y + reglerort(REGLER - 1).hoehe;
        if (fenster.mausGedrueckt(Maustaste::Links) && reglerAktiv < 0 && !aufTafel) {
            pauseOffen = false;
            fenster.mausFangen(true);
        }
        return;
    }
    pauseOffen = false;

    Vec2 bewegung = fenster.mausBewegung();
    spieler.umsehen(bewegung.x, bewegung.y);
    if (fenster.tasteGedrueckt('E')) {
        int wer = tiere.streicheln(spieler.auge(), normiert(spieler.blick()));
        if (wer >= 0) {
            const Tier& t = tiere.alle()[static_cast<size_t>(wer)];
            for (int i = 0; i < 12; ++i) {
                Kruemel k;
                k.ort = t.ort + Vec3(streuung(-0.4f, 0.4f), streuung(0.7f, 1.1f), streuung(-0.4f, 0.4f));
                k.fahrt = Vec3(0.0f, streuung(0.5f, 1.3f), 0.0f);
                k.farbe = Vec3(1.0f, 0.18f, 0.32f);
                k.dauer = k.rest = streuung(0.7f, 1.3f);
                k.mass = 0.07f;
                k.gluehen = 1.2f;
                k.schwere = 0.0f;
                kruemel.push_back(k);
            }
            if (tonAn) ton.ereignis(Klang::Freude, 0.5f);
        }
    }
    if (fenster.mausGedrueckt(Maustaste::Links)) abbauen();
    if (fenster.mausGedrueckt(Maustaste::Rechts)) setzen();
}

void Spiel::perleSchritt(float dt) {
    if (!perle.fliegt) return;
    perle.alter += dt;
    perle.fahrt.y -= 18.0f * dt;
    int schritte = std::max(1, static_cast<int>(std::ceil(laenge(perle.fahrt) * dt / 0.3f)));
    for (int i = 0; i < schritte; ++i) {
        Vec3 naechster = perle.ort + perle.fahrt * (dt / static_cast<float>(schritte));
        int bx = static_cast<int>(std::floor(naechster.x));
        int by = static_cast<int>(std::floor(naechster.y));
        int bz = static_cast<int>(std::floor(naechster.z));
        bool fern = !welt.geladen(bx, bz) || perle.alter > 7.0f;
        if (!welt.festBei(bx, by, bz) && !fern) {
            perle.ort = naechster;
            continue;
        }
        perle.fliegt = false;
        if (fern) {
            meldungSetzen("Die Perle ist zu weit geflogen", 2.0f);
            return;
        }
        int lx = static_cast<int>(std::floor(perle.ort.x));
        int ly = static_cast<int>(std::floor(perle.ort.y));
        int lz = static_cast<int>(std::floor(perle.ort.z));
        while (ly < HOEHE && (welt.festBei(lx, ly, lz) || welt.festBei(lx, ly + 1, lz))) ++ly;
        spieler.setzen(Vec3(static_cast<float>(lx) + 0.5f, static_cast<float>(ly), static_cast<float>(lz) + 0.5f));
        feuerwerk(perle.ort, Vec3(0.3f, 0.95f, 0.8f), 24);
        if (tonAn) ton.ereignis(Klang::Freude, 0.9f);
        return;
    }
}

void Spiel::kruemelSchritt(float dt) {
    for (size_t i = 0; i < kruemel.size();) {
        Kruemel& k = kruemel[i];
        k.rest -= dt;
        if (k.rest <= 0.0f) {
            kruemel[i] = kruemel.back();
            kruemel.pop_back();
            continue;
        }
        k.fahrt.y -= k.schwere * dt;
        Vec3 n = k.ort + k.fahrt * dt;
        if (k.schwere > 5.0f && welt.festBei(static_cast<int>(std::floor(n.x)), static_cast<int>(std::floor(n.y)), static_cast<int>(std::floor(n.z)))) {
            k.fahrt = Vec3(k.fahrt.x * 0.4f, std::fabs(k.fahrt.y) * 0.25f, k.fahrt.z * 0.4f);
        } else {
            k.ort = n;
        }
        ++i;
    }
}

void Spiel::reiseSchritt(float dt) {
    if (gastwelt || titelOffen) return;
    const Bauplan& plan = welt.plan();
    if (spieler.fliegtGerade() && !reise.flugErlaubt(plan, spieler.fuesse())) {
        spieler.landen();
        meldungSetzen("Am Schrein trägt dich die Luft nicht. Hier musst du bauen.", 3.0f);
    }
    spieler.koennen(reise.tempo(), reise.sprung());

    int naechster = reise.naechster(plan, spieler.fuesse());
    if (naechster >= 0 && !(hinweisMaske & (1 << naechster))) {
        const Schrein& s = plan.schreine[static_cast<size_t>(naechster)];
        float dx = static_cast<float>(s.x) - spieler.fuesse().x;
        float dz = static_cast<float>(s.z) - spieler.fuesse().z;
        if (dx * dx + dz * dz < 20.0f * 20.0f) {
            hinweisMaske |= 1 << naechster;
            jon.sagen(schreinart(naechster).hinweis, 11.0f);
        }
    }

    Reisemeldung m = reise.schritt(dt, plan, welt, spieler.fuesse());
    const Schreinart& art = schreinart(m.nummer);
    Vec3 feuer(static_cast<float>(plan.feuerX) + 0.5f, static_cast<float>(plan.feuerY) + 6.0f, static_cast<float>(plan.feuerZ) + 0.5f);
    switch (m.art) {
        case Reiseereignis::Kristall:
            karteZeigen(art.gabe, std::string("Kristall aus: ") + art.name, art.gabentext, art.farbe);
            feuerwerk(plan.schreine[static_cast<size_t>(m.nummer)].kristall, art.farbe, 90);
            if (reise.gefundenZahl() == SCHREINE) {
                jon.sagen("Das war der letzte! Bring sie alle zum Leuchtfeuer am Anfang.", 9.0f);
            } else {
                jon.sagen("Weiter geht es zum nächsten Strahl. Am Leuchtfeuer kannst du Kristalle jederzeit abgeben.", 8.0f);
            }
            if (tonAn) ton.ereignis(Klang::Freude, 1.0f);
            standSichern();
            break;
        case Reiseereignis::Verschlossen:
            jon.sagen(art.hinweis, 8.0f);
            break;
        case Reiseereignis::Gebracht:
            feuerwerk(sockelOrt(plan, m.nummer) + Vec3(0.5f, 1.8f, 0.5f), art.farbe, 50);
            meldungSetzen(std::to_string(reise.gebrachtZahl()) + " von 5 Kristallen stehen am Leuchtfeuer", 3.0f);
            if (tonAn) ton.ereignis(Klang::Glocke, 0.9f);
            standSichern();
            break;
        case Reiseereignis::Finale:
            finaleUhr = FINALE;
            blockAendern(plan.feuerX, plan.feuerY + 4, plan.feuerZ, STERNSTEIN);
            jon.sagen("Du hast es geschafft! Der Stern leuchtet wieder.", 12.0f);
            if (tonAn) ton.ereignis(Klang::Freude, 1.2f);
            standSichern();
            break;
        default: break;
    }

    if (finaleUhr > 0.0f) {
        float vorher = finaleUhr;
        finaleUhr -= dt;
        float weg = 0.8f - tageszeit;
        if (weg < 0.0f) weg += 1.0f;
        if (weg > 0.01f) tageszeit += weg * klemme(dt * 0.9f, 0.0f, 1.0f);
        if (tageszeit > 1.0f) tageszeit -= 1.0f;
        if (static_cast<int>(vorher * 2.2f) != static_cast<int>(finaleUhr * 2.2f)) {
            Vec3 ort = feuer + Vec3(streuung(-15.0f, 15.0f), streuung(12.0f, 24.0f), streuung(-15.0f, 15.0f));
            feuerwerk(ort, schreinart(static_cast<int>(streuung(0.0f, 4.99f))).farbe, 80);
            if (tonAn) ton.ereignis(Klang::Glocke, 0.5f);
        }
    }
}

void Spiel::weltSchritt(float dt) {
    zeit += dt;
    if (start.bilder == 0) tageszeit += dt / 600.0f;
    if (tageszeit > 1.0f) tageszeit -= 1.0f;
    if (meldungZeit > 0.0f) meldungZeit -= dt;
    if (karteZeit > 0.0f) karteZeit -= dt;
    if (blitz > 0.0f) blitz -= dt;
    schlag = std::max(0.0f, schlag - dt * 4.5f);

    bool darf = fenster.mausGefangen() && !menueOffen && !koopSchirm.offen() && !titelOffen;
    welt.umgebungPflegen(spieler.fuesse(), radius, 3, 2);
    Vec3 fuss = spieler.fuesse();
    if (welt.geladen(static_cast<int>(std::floor(fuss.x)), static_cast<int>(std::floor(fuss.z)))) spieler.schritt(dt, welt, fenster, darf);
    koopSchritt(dt);
    jon.schritt(dt, welt, spieler.fuesse(), spieler.gierung());
    if (jon.hatGesetzt()) {
        if (koop.spielt()) {
            const Bauschritt& b = jon.zuletzt();
            post.push_back({b.x, b.y, b.z, b.block});
        }
        if (tonAn) ton.ereignis(Klang::Ernte, 0.35f);
    }
    tiere.schritt(dt, welt, spieler.fuesse());
    ziel = welt.strahl(spieler.auge(), spieler.blick(), 6.5f);

    for (size_t i = 0; i < zuender.size();) {
        zuender[i].rest -= dt;
        if (zuender[i].rest <= 0.0f) {
            Zuender kopie = zuender[i];
            zuender[i] = zuender.back();
            zuender.pop_back();
            if (welt.block(kopie.x, kopie.y, kopie.z) == TNT) sprengen(kopie.x, kopie.y, kopie.z);
            continue;
        }
        ++i;
    }
    perleSchritt(dt);
    kruemelSchritt(dt);
    reiseSchritt(dt);

    if (tonAn) {
        float nacht = klemme(1.0f - std::sin(tageszeit * TAU) * 1.4f, 0.0f, 1.0f);
        ton.stimmung(0.14f + nacht * 0.16f, spieler.imWasser() ? 0.5f : 0.06f);
    }

    sicherungsUhr -= dt;
    if (sicherungsUhr <= 0.0f) {
        sicherungsUhr = 60.0f;
        standSichern();
    }
}

void Spiel::koopSchritt(float dt) {
    KoopZustand zustand;
    zustand.ort = spieler.fuesse();
    zustand.gierung = spieler.gierung();
    zustand.neigung = spieler.neigung();
    koop.eigenerZustand(zustand);
    koop.schritt(dt);
    koop.freundeBewegen(dt);

    for (int i = 0; i < 6 && !post.empty() && koop.spielt(); ++i) {
        const Vorgabe& v = post.front();
        koop.blockSenden(v.x, v.y, v.z, v.block, spieler.fuesse());
        post.pop_front();
    }

    if (koop.spielt() && koop.saat() != 0 && koop.saat() != koopSaat) {
        koopSaat = koop.saat();
        if (!koop.gastgeber()) {
            standSichern();
            gastwelt = true;
            zuender.clear();
            tiere.leeren();
            welt.beginnen(static_cast<unsigned>(koopSaat));
            welt.umgebungPflegen(spieler.fuesse(), 2, 128, 0);
            meldungSetzen("Du bist jetzt in der Welt deines Freundes", 4.0f);
        }
    }
    if (gastwelt && !koop.aktiv()) {
        gastwelt = false;
        koopSaat = 0;
        post.clear();
        zuender.clear();
        tiere.leeren();
        welt.beginnen(start.saat);
        reise.beginnen();
        spielerAbsetzen();
        standLaden();
        meldungSetzen("Zurück in deiner eigenen Welt", 4.0f);
    }
    if (koop.startpunktFrisch()) {
        Vec3 punkt = koop.startpunkt();
        welt.umgebungPflegen(punkt, 2, 128, 0);
        int boden = welt.hoeheBei(static_cast<int>(std::floor(punkt.x)), static_cast<int>(std::floor(punkt.z)));
        if (punkt.y < static_cast<float>(boden)) punkt.y = static_cast<float>(boden + 2);
        spieler.setzen(punkt);
    }

    int bx = 0;
    int by = 0;
    int bz = 0;
    int block = 0;
    while (koop.blockHolen(bx, by, bz, block)) {
        if (block >= 0 && block < BLOCK_ANZAHL) welt.setzeBlock(bx, by, bz, static_cast<unsigned char>(block));
    }
    std::string zeile;
    while (koop.spruchHolen(zeile)) meldungSetzen(zeile, 4.0f);
    if (start.koopStarten && koop.stand() == KOOP_LOBBY && koop.gastgeber() && koop.spielerzahl() >= 2) koop.startBitten();
    static int letzterStand = -1;
    if (koop.stand() != letzterStand) {
        letzterStand = koop.stand();
        notiz("Koop: Stand %d, Code %s, Spieler %d, %s", letzterStand, koop.code().empty() ? "-" : koop.code().c_str(),
              koop.spielerzahl(), koop.fehler().empty() ? koop.hinweis().c_str() : koop.fehler().c_str());
    }
}

void Spiel::laufen() {
    double letzte = jetzt();
    int bilder = 0;
    while (fenster.offen()) {
        fenster.ereignisse();
        double nun = jetzt();
        float dt = klemme(static_cast<float>(nun - letzte), 0.0001f, 0.1f);
        letzte = nun;
        bildrate = mische(bildrate, 1.0f / dt, 0.05f);

        eingabeLesen(dt);
        weltSchritt(dt);
        bildBauen();
        bilder += 1;
        bildZaehler = bilder;
        if (start.bilder > 0 && bilder >= start.bilder) {
            if (!start.bilddatei.empty()) bildschirmfoto(start.bilddatei, fenster.breite(), fenster.hoehe());
            break;
        }
        fenster.zeigen();
    }
    notiz("Beendet nach %d Bildern, zuletzt %.1f Bilder je Sekunde, %zu Felder geladen", bildZaehler, bildrate, welt.felderZahl());
}

}
