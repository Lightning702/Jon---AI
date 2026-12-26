#pragma once

#include <deque>
#include <string>
#include <vector>

#include "Atlas.hpp"
#include "Figuren.hpp"
#include "Himmel.hpp"
#include "Lichtmaler.hpp"
#include "Modelle.hpp"
#include "Reise.hpp"
#include "Tiere.hpp"
#include "Welt.hpp"
#include "fw/Fenster.hpp"
#include "fw/Koop.hpp"
#include "fw/KoopSchirm.hpp"
#include "fw/Netz.hpp"
#include "fw/Schrift.hpp"
#include "fw/Ton.hpp"

namespace blockwelt {

struct Startwerte {
    int breite = 1360;
    int hoehe = 800;
    bool vollbild = false;
    bool schnellstart = false;
    bool ohneAnzeige = false;
    bool frisch = false;
    bool blickGesetzt = false;
    int bilder = 0;
    int qualitaet = -1;
    int sofortBau = -1;
    int schrein = -1;
    int kristalle = -1;
    unsigned saat = 1337;
    float tageszeit = 0.2f;
    float gierung = 0.0f;
    float neigung = 0.0f;
    std::string bilddatei;
    std::string koopWunsch;
    bool koopStarten = false;
};

struct Zuender {
    int x = 0;
    int y = 0;
    int z = 0;
    float rest = 0.0f;
};

struct Perle {
    fw::Vec3 ort;
    fw::Vec3 fahrt;
    float alter = 0.0f;
    bool fliegt = false;
};

struct Kruemel {
    fw::Vec3 ort;
    fw::Vec3 fahrt;
    fw::Vec3 farbe;
    float rest = 1.0f;
    float dauer = 1.0f;
    float mass = 0.1f;
    float gluehen = 0.0f;
    float schwere = 16.0f;
};

struct Reglerort {
    float x = 0.0f;
    float y = 0.0f;
    float breite = 0.0f;
    float hoehe = 0.0f;
};

struct Blicksystem {
    fw::Vec3 auge;
    fw::Vec3 blick;
    fw::Vec3 rechts;
    fw::Vec3 oben;
};

class Spiel {
public:
    bool starten(const Startwerte& werte);
    void laufen();
    void beenden();

private:
    void eingabeLesen(float dt);
    void weltSchritt(float dt);
    void reiseSchritt(float dt);
    void perleSchritt(float dt);
    void kruemelSchritt(float dt);
    void bildBauen();
    void weltZeichnen(float weite);
    void leuchtendes(const Umgebung& umgebung);
    void handZeichnen(const Blicksystem& b);
    void freundeZeichnen();
    void anzeige();
    void leisteZeichnen();
    void kompassZeichnen();
    void tafelnZeichnen();
    void absatz(float mitte, float y, float breite, const std::string& text, fw::Farbe farbe, float mass);
    std::vector<std::string> umbrechen(const std::string& text, float breite, float mass) const;
    void bauwerkWaehlen(int nummer);
    void meldungSetzen(const std::string& text, float dauer = 2.4f);
    void karteZeigen(const std::string& titel, const std::string& zeile, const std::string& text, fw::Vec3 farbe);
    void handWechseln(int schritt);
    int taschenzahl() const { return reise.sternstein() ? 17 : 16; }
    void abbauen();
    void setzen();
    void blockAendern(int x, int y, int z, unsigned char id);
    void broesel(int x, int y, int z, unsigned char id, int zahl);
    void feuerwerk(fw::Vec3 ort, fw::Vec3 farbe, int zahl);
    void zuenden(int x, int y, int z);
    void sprengen(int x, int y, int z);
    void perleWerfen();
    void spielerAbsetzen();
    void standLaden();
    void standSichern();
    void netzeBauen();
    Reglerort pausentafel() const;
    Reglerort reglerort(int nummer) const;
    float reglerwert(int nummer) const;
    void reglerSetzen(int nummer, float anteil);
    void reglerSchritt();
    void sichtSetzen(int felder);
    void einstellungenLaden();
    void einstellungenSichern();
    void koopSchritt(float dt);

    fw::Fenster fenster;
    Lichtmaler maler;
    fw::Schrift schrift;
    fw::Schrift titel;
    fw::Ton ton;
    Atlas atlas;
    Himmel himmel;
    Modelle modelle;
    Welt welt;
    Reise reise;
    Tierwelt tiere;
    Spieler spieler;
    MiniJon jon;
    fw::Netz rahmen;
    fw::Netz kugel;
    fw::Netz splitter;
    fw::Netz strahl;
    fw::Netz blockbild[BLOCK_ANZAHL];
    fw::Koop koop;
    fw::KoopSchirm koopSchirm;

    Startwerte start;
    Treffer ziel;
    std::vector<Zuender> zuender;
    std::vector<Kruemel> kruemel;
    std::deque<Vorgabe> post;
    Perle perle;
    float zeit = 0.0f;
    float tageszeit = 0.2f;
    float sicherungsUhr = 60.0f;
    float meldungZeit = 0.0f;
    float bildrate = 60.0f;
    float sichtweite = 90.0f;
    float blitz = 0.0f;
    float schlag = 0.0f;
    float karteZeit = 0.0f;
    float finaleUhr = 0.0f;
    std::string meldung;
    std::string karteTitel;
    std::string karteZeile;
    std::string karteText;
    fw::Vec3 karteFarbe;
    int handFach = 0;
    int radius = 6;
    int bildZaehler = 0;
    int hinweisMaske = 0;
    int reglerAktiv = -1;
    float lautstaerke = 0.35f;
    bool titelOffen = true;
    bool menueOffen = false;
    bool pauseOffen = false;
    bool anzeigeAn = true;
    bool tonAn = false;
    bool gastwelt = false;
    unsigned long long koopSaat = 0;
};

extern const unsigned char TASCHE[17];
extern const Bauwerk BAUWERKE[5];
constexpr int REGLER = 3;

}
