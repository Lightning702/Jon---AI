#pragma once

#include "fw/Mathe.hpp"
#include "fw/Netz.hpp"
#include "fw/Shader.hpp"

namespace blockwelt {

enum class Stoff { Modell = 0, Block = 1, Wasser = 2 };

struct Umgebung {
    fw::Mat4 sicht;
    fw::Mat4 projektion;
    fw::Vec3 auge;
    fw::Vec3 sonne;
    fw::Vec3 lichtweg;
    fw::Vec3 lichtfarbe;
    fw::Vec3 himmel;
    fw::Vec3 boden;
    fw::Vec3 lampe;
    float lampenkraft = 0.0f;
    float sichtweite = 90.0f;
    float zeit = 0.0f;
    float tag = 1.0f;
    float fest = 0.0f;
    bool direkt = false;
};

extern const char* HIMMEL_QUELLE;

class Lichtmaler {
public:
    ~Lichtmaler();

    bool erstellen(int stufe);
    void freigeben();

    void schattenBeginnen(fw::Vec3 mitte, fw::Vec3 lichtweg);
    void schattenEnden();
    bool imSchatten() const { return schattenlauf; }

    void bildBeginnen(int breite, int hoehe);
    void weltBeginnen(const Umgebung& umgebung);
    void bildAbschliessen(float blitz);

    void kacheln(unsigned kennung);
    void stoff(Stoff art);
    void modell(const fw::Mat4& matrix);
    void toenung(fw::Vec3 farbe);
    void leuchten(float wert);
    void deckkraft(float wert);
    void zeichnen(const fw::Netz& netz);

private:
    void puffernAnlegen(int breite, int hoehe);
    void puffernLoesen();

    fw::Shader welt;
    fw::Shader tiefe;
    fw::Shader schluss;
    unsigned kachelbild = 0;
    unsigned schattenbild = 0;
    unsigned schattenziel = 0;
    unsigned mehrziel = 0;
    unsigned mehrfarbe = 0;
    unsigned mehrtiefe = 0;
    unsigned ziel = 0;
    unsigned zielbild = 0;
    unsigned leeresFeld = 0;
    int schattenmass = 2048;
    int proben = 4;
    int bildBreite = 0;
    int bildHoehe = 0;
    float schattenweite = 52.0f;
    fw::Mat4 schattenmatrix;
    bool schattenlauf = false;
};

}
