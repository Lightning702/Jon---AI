#pragma once

#include <string>
#include <vector>

#include "Welt.hpp"
#include "fw/Fenster.hpp"
#include "Lichtmaler.hpp"
#include "fw/Netz.hpp"

namespace blockwelt {

using fw::Vec3;

class Spieler {
public:
    void setzen(Vec3 ort);
    void blickSetzen(float gierung, float neigung);
    void schritt(float dt, const Welt& welt, fw::Fenster& fenster, bool eingabeAn);
    void umsehen(float dx, float dy);
    void springen();
    float mausstufe() const { return mausfaktor; }
    void mausstufeSetzen(float wert) { mausfaktor = fw::klemme(wert, 0.2f, 3.0f); }
    void fliegenUmschalten() { fliegt = !fliegt; }
    void landen() { fliegt = false; }
    void koennen(float laufen, float sprung) {
        lauf = laufen;
        kraft = sprung;
    }

    Vec3 fuesse() const { return ort; }
    Vec3 auge() const { return ort + Vec3(0.0f, 1.62f, 0.0f); }
    Vec3 blick() const;
    float gierung() const { return gier; }
    float neigung() const { return neig; }
    bool imWasser() const { return schwimmt; }
    bool fliegtGerade() const { return fliegt; }
    bool geradeGelaufen() const { return laufTakt > 0.0f; }
    float laufphase() const { return laufTakt; }

private:
    bool trifft(const Welt& welt, Vec3 pruefOrt) const;

    Vec3 ort{0.0f, 40.0f, 0.0f};
    Vec3 fahrt{0.0f, 0.0f, 0.0f};
    float gier = 0.0f;
    float neig = -0.2f;
    float laufTakt = 0.0f;
    float mausfaktor = 1.0f;
    float lauf = 1.0f;
    float kraft = 8.1f;
    bool amBoden = false;
    bool fliegt = false;
    bool schwimmt = false;
};

enum class Bauwerk { Haus, Turm, Bruecke, Baum, Leuchtfeuer };

struct Bauschritt {
    int x;
    int y;
    int z;
    unsigned char block;
};

class MiniJon {
public:
    void erstellen();
    void freigeben();
    void setzen(Vec3 ort);

    void schritt(float dt, Welt& welt, Vec3 spieler, float spielerGierung);
    void sagen(const std::string& text, float dauer = 6.0f) {
        sagt = text;
        sagtZeit = dauer;
    }
    void zeichnen(Lichtmaler& maler, float zeit) const;

    void auftrag(Bauwerk werk, Welt& welt, Vec3 spieler, float gierung);
    bool baut() const { return !plan.empty(); }
    int offen() const { return static_cast<int>(plan.size()); }
    const std::string& spruch() const { return sagt; }
    float spruchZeit() const { return sagtZeit; }
    Vec3 ort() const { return stelle; }
    const Bauschritt& zuletzt() const { return letzter; }
    bool hatGesetzt() {
        bool wert = eben;
        eben = false;
        return wert;
    }

private:
    void planFuer(Bauwerk werk, const Welt& welt, int mx, int my, int mz);

    fw::Netz netz;
    std::vector<Bauschritt> plan;
    Vec3 stelle{0.0f, 40.0f, 0.0f};
    Vec3 ziel{0.0f, 40.0f, 0.0f};
    float richtung = 0.0f;
    float takt = 0.0f;
    float legeUhr = 0.0f;
    float sagtZeit = 0.0f;
    std::string sagt;
    Bauschritt letzter{0, 0, 0, 0};
    bool eben = false;
};

const char* bauwerkName(Bauwerk werk);

}
