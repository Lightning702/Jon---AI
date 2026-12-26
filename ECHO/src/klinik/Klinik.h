#pragma once

#include "Haus.h"
#include "Wesen.h"
#include "../platform/Window.h"
#include "../ui/UIRenderer.h"
#include "../audio/AudioEngine.h"
#include "../game/Player.h"
#include "../game/Flashlight.h"
#include <deque>
#include <sstream>

namespace klinik {

enum class Lage { Start, Vorspann, Spiel, Pause, Lesen, Tod, Schluss };

struct Eingabe {
    echo::PlayerInput spieler;
    bool benutzen = false;
    bool lampe = false;
    bool batterie = false;
    bool hinweis = false;
    bool antworten = false;
    int etage = -1;
};

struct Stand {
    bool gueltig = false;
    bool lampe = false, karte = false, schluessel = false, rekorder = false;
    bool eingesetzt = false, strom = false, telefon = false, geantwortet = false;
    int sicherungen = 0, zettel = 0, batterien = 0;
    u32 schrecken = 0;
    int besucht = 0;
    Vec3 ort;
    float blick = 0.0f, ladung = 1.0f, zeit = 0.0f;
    int ersatz = 0, tode = 0;
};

struct Einstellungen {
    float maus = 0.35f;
    float laut = 0.85f;
    float hell = 0.5f;
    int grafik = -1;
    int schwer = 1;
};

enum Suche { SUCHE_FORT = 0, SUCHE_STREIFE, SUCHE_HORCHT, SUCHE_JAGT, SUCHE_LAUSCHT };

struct Jaegerin {
    Wesen w;
    int art = SUCHE_FORT;
    std::vector<Vec3> pfad;
    size_t punkt = 0;
    float zeit = 0.0f, pfadZeit = 0.0f, schritt = 0.0f, ruhe = 0.0f;
    Vec3 ziel;
};

struct Verbundener {
    Wesen w;
    std::vector<Vec3> pfad;
    size_t punkt = 0;
    float pfadZeit = 0.0f, schritt = 0.0f;
    bool wach = false;
};

struct Schreck {
    int art = -1;
    int marke = -1;
    int stufe = 0;
    float t = 0.0f, gesamt = 0.0f;
    std::string gestalt;
    std::vector<Wesen> wesen;
    std::vector<Vec3> pfad;
    size_t punkt = 0;
    std::vector<int> lampen;
    Vec3 ort;
    int tuer = -1;
};

class Klinik {
public:
    bool init(echo::Window* w, echo::Renderer* r, echo::UIRenderer* u, echo::AudioEngine* a, int preset, bool probe);
    void shutdown();
    void oeffnen();
    void schliessen();
    void tick(float dt);
    void renderFrame();
    void drawOverlay();
    bool wantsCollection() const { return zurSammlung; }
    void clearCollectionRequest() { zurSammlung = false; }
    void vorschau(float dt, float zeit);
    int selbsttest();
    void stelle(const std::string& s);

private:
    struct Greifbar {
        enum Art { NICHTS, TUER, DING, ZETTEL, KASTEN, HEBEL, TELEFON, REKORDER, SPIND, AUTO, KABINE } art = NICHTS;
        int index = -1;
        Vec3 ort;
        std::string text;
        bool halten = false;
    };

    void neuesSpiel();
    void aufbauen(const Stand& s);
    void sichern(const Vec3& ort, float blick);
    void schreiben();
    bool lesenStand(Stand& s) const;
    void einstellungenLesen();
    void einstellungenSchreiben();
    void einstellungenAnwenden(bool grafik);

    void schritt(const Eingabe& e, float dt);
    void spielerSchritt(const Eingabe& e, float dt);
    void ebenenWechsel(int neu);
    Greifbar suchen() const;
    void benutzen(const Greifbar& g);
    void nehmen(const Marke& m);
    void aufzugSchritt(const Eingabe& e, float dt);
    void geraeusch(const Vec3& ort, float weite);
    void sagen(const std::string& t, float dauer);
    void meldung(const std::string& t);
    std::string auftrag() const;
    Vec3 naechstesZiel() const;
    Vec3 wegZu(const Vec3& ziel) const;

    void jaegerinSchritt(float dt);
    void jaegerinHolen(const Vec3& fern, float mindest);
    void gehen(Wesen& w, std::vector<Vec3>& pfad, size_t& punkt, float tempo, float dt, bool leise);
    void verbundeneAufstellen(int ebene);
    void verbundeneSchritt(float dt);
    void fangen(const std::string& art);
    bool imBlick(const Vec3& p, float rand) const;

    void schreckPruefen();
    void schreckStarten(int marke);
    void schreckSchritt(float dt);
    void schreckEnde();
    void schrei(float stark);
    Vec3 vorSpieler(float weit) const;

    void lichtSetzen(float dt);
    void startLicht(float dt);
    void szene(bool innen);
    void menueSchritt(float dt);
    void einstellungSchritt();
    void menueZeichnen();
    void einstellungZeichnen();
    void spielZeichnen();
    void balken(float x, float y, float b, float h, float k, const Vec4& f);
    bool projizieren(const Vec3& p, float& x, float& y) const;
    std::vector<std::string> menuePunkte() const;
    void menueWaehlen(int i);
    void klang(int id, const Vec3& ort, float laut = 1.0f, float hoch = 1.0f);

    echo::Window* fenster = nullptr;
    echo::Renderer* renderer = nullptr;
    echo::UIRenderer* ui = nullptr;
    echo::AudioEngine* audio = nullptr;
    Haus haus;
    echo::Player spieler;
    echo::Flashlight lampe;
    Stand stand, gesichert;
    Einstellungen wahl;
    int startPreset = 2;
    bool probe = false, bereit = false, zurSammlung = false, stillstand = false;

    Lage lage = Lage::Start;
    bool inEinstellungen = false;
    int menueWahl = 0, reglerWahl = 0, reglerGriff = -1;
    float zeit = 0.0f, lageZeit = 0.0f, blende = 1.0f;
    float blitz = 0.0f, blitzPause = 6.0f, donner = -1.0f;
    int raumJetzt = -1, ebeneJetzt = EBENE_PARK;
    float titelZeit = 0.0f, auftragZeit = 0.0f, hinweisZeit = 0.0f;
    std::string raumTitel, meldungText, auftragText;
    float meldungZeit = 0.0f;
    std::deque<std::pair<std::string, float>> rede;
    float redeZeit = 0.0f;
    int lesend = -1;
    bool rekorderText = false;

    int versteck = -1;
    Vec3 vorVersteck;
    float vorBlick = 0.0f;
    float lampeNah = 4.0f;
    float lampeTot = 0.0f, schock = 0.0f, weiss = 0.0f, angst = 0.0f, eigenLaut = 0.0f;
    Greifbar griff;

    int aufzugEbene = EBENE_KELLER;
    float aufzugRuf = -1.0f, fahrt = -1.0f, aufzugOffen = 0.0f;
    int rufEbene = -1, fahrtZiel = -1;

    Jaegerin jagd;
    std::vector<Verbundener> starre;
    std::vector<Wesen> statisten;
    std::vector<int> statistMarke;
    Schreck schreck;
    float schreckRuhe = 0.0f;
    std::vector<int> schreckMarken;
    std::deque<std::pair<float, float>> echos;

    int startVersuch = 0;
    float autoZeit = -1.0f;
    bool gutesEnde = false;
    std::string todText;
    float klingel = 0.0f, brummZeit = 0.0f, tropfen = 4.0f;
    echo::SoundHandle tonWind, tonBrumm, tonAlarm, tonGenerator, tonRegen, tonLied;
    em::Rng rng;
    Wesen menueWesen;
    echo::CameraData kamera;
    Umgebung umwelt;
    bool freieKamera = false;
};

}
