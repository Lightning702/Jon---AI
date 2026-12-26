#include "Klinik.h"
#include "Texte.h"
#include "../core/FileSystem.h"
#include "../core/Log.h"

using namespace echo;

namespace klinik {

namespace {

const char* SPEICHER = "saves/klinik.txt";
const char* WAHL = "saves/klinik-einstellungen.txt";

enum SchreckArt { SPRUNG = 0, LAEUFER, LICHTER, TUERSCHLAG, HINTER, SITZENDE, ROLLT, STEHTAUF, KLOPFEN };

struct Zuordnung { int ebene; const char* name; int art; const char* wer; };

const Zuordnung SCHRECKEN[] = {
    { EBENE_STATION, "zimmer_202", ROLLT, "" },
    { EBENE_STATION, "bad", STEHTAUF, "verbunden" },
    { EBENE_STATION, "gang_0", TUERSCHLAG, "" },
    { EBENE_STATION, "gang_1", LAEUFER, "patient" },
    { EBENE_STATION, "gang_2", HINTER, "verbunden" },
    { EBENE_CHIRURGIE, "op_1", SPRUNG, "chirurg" },
    { EBENE_CHIRURGIE, "schleuse", HINTER, "chirurg" },
    { EBENE_CHIRURGIE, "gang_0", ROLLT, "" },
    { EBENE_CHIRURGIE, "gang_1", LICHTER, "chirurg" },
    { EBENE_CHIRURGIE, "gang_2", TUERSCHLAG, "" },
    { EBENE_ERD, "notaufnahme", LAEUFER, "verbunden" },
    { EBENE_ERD, "kapelle", HINTER, "nachtschwester" },
    { EBENE_ERD, "warte", SITZENDE, "verbunden" },
    { EBENE_ERD, "gang_0", SPRUNG, "verbunden" },
    { EBENE_ERD, "gang_1", LAEUFER, "hausmeister" },
    { EBENE_ERD, "gang_2", LICHTER, "patient" },
    { EBENE_KELLER, "leichenhalle", KLOPFEN, "patient" },
    { EBENE_KELLER, "waesche", TUERSCHLAG, "" },
    { EBENE_KELLER, "kellerlager", SPRUNG, "hausmeister" },
    { EBENE_KELLER, "gang_0", LICHTER, "verbunden" },
    { EBENE_KELLER, "gang_1", ROLLT, "" },
    { EBENE_KELLER, "gang_2", HINTER, "nachtschwester" }
};

const char* EBENENNAME[EBENEN] = { "Keller", "Erdgeschoss", "Chirurgie", "Station", "Parkdeck" };

const char* modellFuer(const std::string& ding) {
    if (ding == "batterie2" || ding == "batterie3") return "batterie";
    if (ding == "kellerschluessel") return "schluessel";
    return ding.c_str();
}

}

bool Klinik::init(Window* w, Renderer* r, UIRenderer* u, AudioEngine* a, int preset, bool p) {
    fenster = w;
    renderer = r;
    ui = u;
    audio = a;
    probe = p;
    startPreset = preset;
    if (bereit) return true;
    if (!haus.bauen()) return false;
    rng.setSeed(0x307307ULL);
    schreckMarken.clear();
    for (size_t i = 0; i < haus.plan.marken.size(); i++)
        if (haus.plan.marken[i].art == "schreck") schreckMarken.push_back((int)i);
    einstellungenLesen();
    bereit = true;
    return true;
}

void Klinik::shutdown() {
    haus.aufloesen();
    bereit = false;
}

void Klinik::klang(int id, const Vec3& ort, float laut, float hoch) { audio->playAt(id, ort, laut, hoch); }

void Klinik::sagen(const std::string& t, float dauer) { rede.push_back({ t, dauer }); }

void Klinik::meldung(const std::string& t) {
    meldungText = t;
    meldungZeit = 3.4f;
}

void Klinik::einstellungenLesen() {
    std::string t;
    if (!fs::readText(WAHL, t)) return;
    std::istringstream s(t);
    std::string k;
    float v;
    while (s >> k >> v) {
        if (k == "maus") wahl.maus = clampf(v, 0.0f, 1.0f);
        else if (k == "laut") wahl.laut = clampf(v, 0.0f, 1.0f);
        else if (k == "hell") wahl.hell = clampf(v, 0.0f, 1.0f);
        else if (k == "grafik") wahl.grafik = clampi((int)v, -1, 3);
        else if (k == "schwer") wahl.schwer = clampi((int)v, 0, 2);
    }
}

void Klinik::einstellungenSchreiben() {
    if (probe) return;
    char b[256];
    std::snprintf(b, sizeof(b), "maus %.3f\nlaut %.3f\nhell %.3f\ngrafik %d\nschwer %d\n", wahl.maus, wahl.laut, wahl.hell, wahl.grafik, wahl.schwer);
    fs::writeText(WAHL, b);
}

void Klinik::einstellungenAnwenden(bool grafik) {
    audio->setMasterVolume(wahl.laut);
    spieler.setSensitivity(0.0004f + 0.0036f * wahl.maus * wahl.maus + 0.0010f * wahl.maus);
    if (grafik) {
        int p = wahl.grafik >= 0 && startPreset < 0 ? wahl.grafik : startPreset >= 0 ? startPreset : QualitySettings::detectPreset();
        if (renderer->quality().preset != p) {
            QualitySettings q;
            q.applyPreset(p);
            renderer->setQuality(q);
        }
    }
}

bool Klinik::lesenStand(Stand& s) const {
    std::string t;
    if (!fs::readText(SPEICHER, t)) return false;
    std::istringstream f(t);
    std::string k;
    Stand n;
    float fassung = 0;
    while (f >> k) {
        float v = 0;
        if (!(f >> v)) break;
        if (k == "fassung") fassung = v;
        else if (k == "lampe") n.lampe = v > 0;
        else if (k == "karte") n.karte = v > 0;
        else if (k == "schluessel") n.schluessel = v > 0;
        else if (k == "rekorder") n.rekorder = v > 0;
        else if (k == "eingesetzt") n.eingesetzt = v > 0;
        else if (k == "strom") n.strom = v > 0;
        else if (k == "sicherungen") n.sicherungen = (int)v & 7;
        else if (k == "zettel") n.zettel = (int)v & 31;
        else if (k == "batterien") n.batterien = (int)v & 7;
        else if (k == "schrecken") n.schrecken = (u32)v;
        else if (k == "besucht") n.besucht = (int)v & 31;
        else if (k == "x") n.ort.x = clampf(v, 0.5f, BREIT - 0.5f);
        else if (k == "y") n.ort.y = clampf(v, -4.0f, 12.0f);
        else if (k == "z") n.ort.z = clampf(v, 0.5f, TIEF - 0.5f);
        else if (k == "blick") n.blick = v;
        else if (k == "ladung") n.ladung = clampf(v, 0.0f, 1.0f);
        else if (k == "ersatz") n.ersatz = clampi((int)v, 0, 9);
        else if (k == "tode") n.tode = (int)v;
        else if (k == "zeit") n.zeit = v;
    }
    if (fassung < 1.0f) return false;
    n.gueltig = true;
    s = n;
    return true;
}

void Klinik::schreiben() {
    if (probe) return;
    const Stand& s = gesichert;
    char b[768];
    std::snprintf(b, sizeof(b),
        "fassung 1\nlampe %d\nkarte %d\nschluessel %d\nrekorder %d\neingesetzt %d\nstrom %d\nsicherungen %d\nzettel %d\nbatterien %d\n"
        "schrecken %u\nbesucht %d\nx %.3f\ny %.3f\nz %.3f\nblick %.4f\nladung %.3f\nersatz %d\ntode %d\nzeit %.1f\n",
        s.lampe, s.karte, s.schluessel, s.rekorder, s.eingesetzt, s.strom, s.sicherungen, s.zettel, s.batterien,
        s.schrecken, s.besucht, s.ort.x, s.ort.y, s.ort.z, s.blick, s.ladung, s.ersatz, s.tode, s.zeit);
    fs::writeText(SPEICHER, b);
}

void Klinik::sichern(const Vec3& ort, float blick) {
    if (stand.telefon) return;
    stand.ort = ort;
    stand.blick = blick;
    stand.ladung = std::max(lampe.batteryLevel(), 0.35f);
    stand.ersatz = lampe.spareBatteries();
    stand.gueltig = true;
    gesichert = stand;
    schreiben();
}

void Klinik::aufbauen(const Stand& s) {
    stand = s;
    haus.zuruecksetzen();
    umwelt = Umgebung();
    umwelt.strom = s.strom;
    spieler = Player();
    spieler.setFovBase(1.17f);
    einstellungenAnwenden(false);
    spieler.reset(s.ort, s.blick);
    lampe.reset();
    lampe.setBattery(s.ladung);
    lampe.addSpare(s.ersatz - lampe.spareBatteries());
    lampe.setOn(s.lampe);
    for (size_t i = 0; i < haus.tueren.size(); i++) {
        const std::string& a = haus.plan.tueren[i].schloss;
        if ((a == "karte" && s.karte) || (a == "keller" && s.schluessel) || (a == "strom" && s.strom)) haus.tueren[i].gesperrt = false;
    }
    jagd = Jaegerin();
    starre.clear();
    statisten.clear();
    statistMarke.clear();
    schreck = Schreck();
    schreckRuhe = 6.0f;
    echos.clear();
    versteck = -1;
    lampeTot = schock = weiss = angst = eigenLaut = 0.0f;
    aufzugEbene = EBENE_KELLER;
    aufzugRuf = fahrt = -1.0f;
    aufzugOffen = 0.0f;
    autoZeit = -1.0f;
    startVersuch = 0;
    gutesEnde = false;
    rede.clear();
    redeZeit = 0.0f;
    meldungZeit = 0.0f;
    griff = Greifbar();
    raumJetzt = -1;
    ebeneJetzt = -1;
    auftragText.clear();
    audio->stop(tonAlarm, 0.2f);
    audio->stop(tonGenerator, 0.2f);
    audio->stop(tonLied, 0.2f);
    ebenenWechsel(ebeneBei(s.ort.y));
}

void Klinik::neuesSpiel() {
    Stand s;
    const Marke* m = haus.plan.marke("start", "start");
    s.ort = m ? m->ort : Vec3(14, 12, 16.8f);
    s.blick = -(m ? m->dreh : 0.0f);
    s.gueltig = true;
    aufbauen(s);
    gesichert = stand;
}

void Klinik::ebenenWechsel(int neu) {
    if (neu == ebeneJetzt) return;
    ebeneJetzt = neu;
    jagd.art = SUCHE_FORT;
    jagd.w.da = false;
    jagd.ruhe = neu == EBENE_STATION ? 25.0f : 14.0f;
    if (stand.telefon) jagd.ruhe = 0.0f;
    verbundeneAufstellen(neu);
    statisten.clear();
    statistMarke.clear();
    for (size_t k = 0; k < sizeof(SCHRECKEN) / sizeof(SCHRECKEN[0]); k++) {
        const Zuordnung& z = SCHRECKEN[k];
        if (z.ebene != neu || (stand.schrecken & (1u << k)) || stand.telefon) continue;
        if (z.art == SITZENDE) {
            const Vec3 sitze[] = { Vec3(26.1f, 0, 18.35f), Vec3(26.1f, 0, 20.5f), Vec3(29.7f, 0, 18.4f), Vec3(29.7f, 0, 21.2f), Vec3(26.1f, 0, 16.3f) };
            for (int i = 0; i < 5; i++) {
                Wesen w;
                w.setzen(haus, z.wer, sitze[i] + Vec3(sitze[i].x < 28 ? 0.02f : -0.02f, bodenhoehe(neu), 0), sitze[i].x < 28 ? HALF_PI : -HALF_PI, HALTUNG_SITZEN);
                statisten.push_back(w);
                statistMarke.push_back((int)k);
            }
        } else if (z.art == STEHTAUF) {
            Wesen w;
            w.setzen(haus, z.wer, Vec3(16.0f, bodenhoehe(neu) + 0.12f, 21.35f), 0.0f, HALTUNG_SITZEN);
            statisten.push_back(w);
            statistMarke.push_back((int)k);
        }
    }
}

void Klinik::oeffnen() {
    lage = Lage::Start;
    lageZeit = 0.0f;
    inEinstellungen = false;
    menueWahl = 0;
    blende = 1.0f;
    zurSammlung = false;
    if (!probe) fenster->setCursorLocked(false);
    einstellungenAnwenden(true);
    audio->setTension(0.0f);
    audio->setHeartbeatRate(0.0f);
    audio->setReverb(0.75f, 0.35f, 0.22f);
    PlayParams p;
    p.spatial = false;
    p.looping = true;
    p.volume = 0.30f;
    p.fadeIn = 2.0f;
    if (!audio->isPlaying(tonWind)) tonWind = audio->play(SFX_WIND, p);
    p.volume = 0.16f;
    if (!audio->isPlaying(tonRegen)) tonRegen = audio->play(SFX_RAIN, p);
    p.volume = 0.30f;
    if (!audio->isPlaying(tonBrumm)) tonBrumm = audio->play(SFX_DRONE, p);
}

void Klinik::schliessen() {
    for (SoundHandle* h : { &tonWind, &tonBrumm, &tonAlarm, &tonGenerator, &tonRegen, &tonLied }) audio->stop(*h, 0.4f);
    audio->setTension(0.0f);
    audio->setHeartbeatRate(0.0f);
    if (!probe) fenster->setCursorLocked(false);
}

std::string Klinik::auftrag() const {
    if (!stand.lampe) return "Nimm die Taschenlampe von der Motorhaube";
    if (ebeneJetzt == EBENE_PARK && !stand.telefon) return "Geh durch das Treppenhaus in die Klinik hinunter";
    if (!stand.karte) return "Finde eine Schlüsselkarte im Stationszimmer";
    int zahl = (stand.sicherungen & 1) + ((stand.sicherungen >> 1) & 1) + ((stand.sicherungen >> 2) & 1);
    char b[160];
    if (!stand.eingesetzt) {
        if (zahl < 3 && stand.sicherungen == 0 && ebeneJetzt == EBENE_STATION) return "Nimm das Treppenhaus Ost hinunter in die Chirurgie";
        if (zahl < 3) {
            std::string wo;
            if (!(stand.sicherungen & 1)) wo += "OP 2";
            if (!(stand.sicherungen & 2)) wo += std::string(wo.empty() ? "" : ", ") + "Blutbank";
            if (!(stand.sicherungen & 4)) wo += std::string(wo.empty() ? "" : ", ") + "Kapelle";
            std::snprintf(b, sizeof(b), "Finde die Sicherungen (%d von 3): %s", zahl, wo.c_str());
            return b;
        }
        if (!stand.schluessel) return "Hol den Kellerschlüssel aus der Verwaltung im Erdgeschoss";
        if (ebeneJetzt != EBENE_KELLER) return "Geh über das Treppenhaus West in den Keller";
        return "Setz die Sicherungen im Generatorraum in den Kasten";
    }
    if (!stand.strom) return "Starte den Generator";
    if (!stand.telefon) return "Das Telefon klingelt. Geh in die Telefonzentrale";
    if (ebeneJetzt != EBENE_PARK) return "LAUF ZUM AUFZUG";
    return "Zum Auto. Dreh dich nicht um";
}

Vec3 Klinik::naechstesZiel() const {
    auto m = [&](const char* a, const char* n, int w = -1) {
        const Marke* k = haus.plan.marke(a, n, w);
        return k ? k->ort : spieler.position();
    };
    if (!stand.lampe) return m("ding", "taschenlampe");
    if (!stand.karte) return m("ding", "karte");
    if (!stand.eingesetzt) {
        if (!(stand.sicherungen & 1)) return m("ding", "sicherung", 1);
        if (!(stand.sicherungen & 2)) return m("ding", "sicherung", 2);
        if (!(stand.sicherungen & 4)) return m("ding", "sicherung", 3);
        if (!stand.schluessel) return m("ding", "kellerschluessel");
        return m("kasten", "sicherungskasten") + Vec3(0, 1.35f, 0);
    }
    if (!stand.strom) return m("hebel", "generator");
    if (!stand.telefon) return m("band", "telefon");
    return m("auto", "auto") + Vec3(0, 1.0f, 0);
}

Vec3 Klinik::wegZu(const Vec3& ziel) const {
    int hier = ebeneBei(spieler.position().y), dort = ebeneBei(ziel.y);
    if (hier == dort) return ziel;
    float y = bodenhoehe(hier) + 1.1f;
    if (stand.strom) return Vec3(22.0f, y, 13.5f);
    if (hier == EBENE_PARK || (hier == EBENE_ERD && dort < hier)) return Vec3(3.2f, y, 12.0f);
    if (hier == EBENE_KELLER || (hier == EBENE_STATION && dort > hier)) return Vec3(3.2f, y, 12.0f);
    return Vec3(40.8f, y, 12.0f);
}

void Klinik::geraeusch(const Vec3& ort, float weite) {
    eigenLaut = std::max(eigenLaut, clampf(weite / 16.0f, 0.0f, 1.0f));
    if (jagd.art == SUCHE_FORT || !jagd.w.da) return;
    float f = wahl.schwer == 0 ? 0.65f : wahl.schwer == 2 ? 1.3f : 1.0f;
    float d = distance(ort, jagd.w.ort);
    if (haus.raumBei(ort) != haus.raumBei(jagd.w.ort)) d *= 1.35f;
    if (d > weite * f) return;
    bool nah = d < 6.5f * f || jagd.art == SUCHE_JAGT;
    if (nah && jagd.art != SUCHE_JAGT) {
        klang(SFX_SCREECH, jagd.w.kopf(), 0.9f, 0.9f);
        audio->play2D(SFX_STING_LOW, 0.5f, 1.0f);
        haus.lichtAus(haus.raumBei(jagd.w.ort), 1.2f);
    }
    if (!nah && jagd.art != SUCHE_HORCHT) klang(SFX_VOICE_FAR, jagd.w.kopf(), 0.8f, 0.9f);
    jagd.art = nah ? SUCHE_JAGT : SUCHE_HORCHT;
    jagd.ziel = ort;
    jagd.zeit = 0.0f;
    jagd.pfadZeit = 0.0f;
}

void Klinik::jaegerinHolen(const Vec3& fern, float mindest) {
    float best = -1.0f;
    Vec3 ort;
    int e = ebeneJetzt;
    for (const Raum& r : haus.plan.raeume) {
        if (r.ebene != e || r.treppe() || r.aufzug() || r.name == "deck") continue;
        Vec3 p = haus.freierPlatz(r.mitte());
        int i = haus.raumBei(p);
        float d = distance(p, fern);
        if (d < mindest || haus.sichtbar(i)) continue;
        std::vector<Vec3> w;
        if (!haus.weg(p, spieler.position(), w)) continue;
        float wert = 30.0f - std::fabs(d - mindest - 4.0f) + rng.range(0.0f, 6.0f);
        if (wert > best) { best = wert; ort = p; }
    }
    if (best < 0.0f) { jagd.ruhe = 6.0f; return; }
    jagd.w.setzen(haus, "nachtschwester", ort, 0.0f, HALTUNG_GEHEN);
    jagd.art = SUCHE_STREIFE;
    jagd.pfad.clear();
    jagd.zeit = 0.0f;
    klang(SFX_LULLABY, ort + Vec3(0, 1.5f, 0), 0.7f, 0.82f);
}

void Klinik::gehen(Wesen& w, std::vector<Vec3>& pfad, size_t& punkt, float tempo, float dt, bool leise) {
    w.tempo = 0.0f;
    if (punkt >= pfad.size()) return;
    Vec3 d = pfad[punkt] - w.ort;
    d.y = 0;
    float l = length(d);
    float weit = tempo * dt;
    if (l <= weit + 0.05f) {
        w.ort.x = pfad[punkt].x;
        w.ort.z = pfad[punkt].z;
        punkt++;
    } else {
        w.ort += d * (weit / l);
        float z = std::atan2(d.x, -d.z);
        w.blick = wrapAngle(w.blick + wrapAngle(z - w.blick) * (1.0f - std::exp(-9.0f * dt)));
    }
    w.tempo = tempo;
    int e = ebeneBei(w.ort.y);
    for (size_t i = 0; i < haus.tueren.size(); i++) {
        TuerStand& t = haus.tueren[i];
        const TuerPlan& p = haus.plan.tueren[i];
        if (p.ebene != e || t.gesperrt || t.ziel > 0.5f || p.art == "aufzug" || p.art == "offen") continue;
        if (distance(Vec3(t.mitte.x, w.ort.y, t.mitte.z), w.ort) > 1.15f) continue;
        haus.tuerBewegen((int)i, true, w.ort);
        klang(leise ? SFX_DOOR_CREAK : SFX_DOOR_SLAM, t.mitte + Vec3(0, 1, 0), leise ? 0.7f : 1.0f);
    }
}

void Klinik::jaegerinSchritt(float dt) {
    float gemuet = wahl.schwer == 0 ? 0.82f : wahl.schwer == 2 ? 1.16f : 1.0f;
    if (jagd.art == SUCHE_FORT) {
        if (ebeneJetzt == EBENE_PARK || !stand.karte || schreck.art >= 0) return;
        jagd.ruhe -= dt;
        if (jagd.ruhe <= 0.0f) {
            if (stand.telefon) {
                Vec3 p = haus.freierPlatz(Vec3(38.5f, bodenhoehe(EBENE_KELLER), 12.0f));
                jagd.w.setzen(haus, "nachtschwester", p, -HALF_PI, HALTUNG_RENNEN);
                jagd.art = SUCHE_JAGT;
                jagd.pfad.clear();
                klang(SFX_SCREAM, jagd.w.kopf(), 1.0f, 0.8f);
            } else {
                jaegerinHolen(spieler.position(), 13.0f);
            }
        }
        return;
    }
    Wesen& w = jagd.w;
    Vec3 ich = spieler.position();
    float d = distance(ich, w.ort);
    bool flucht = stand.telefon;
    jagd.zeit += dt;
    jagd.pfadZeit -= dt;

    auto lenken = [&](const Vec3& ziel) {
        if (jagd.pfadZeit > 0.0f && jagd.punkt < jagd.pfad.size()) return true;
        jagd.pfadZeit = 0.45f;
        jagd.punkt = 0;
        return haus.weg(w.ort, ziel, jagd.pfad);
    };

    if (jagd.art == SUCHE_STREIFE) {
        w.haltung(HALTUNG_GEHEN);
        if (jagd.punkt >= jagd.pfad.size()) {
            Vec3 best = w.ort;
            float wert = 1e9f;
            for (int i = 0; i < 6; i++) {
                const Raum& r = haus.plan.raeume[(size_t)rng.rangeInt(0, (int)haus.plan.raeume.size())];
                if (r.ebene != ebeneJetzt || r.treppe() || r.aufzug() || r.name == "deck") continue;
                Vec3 p = haus.freierPlatz(r.mitte());
                float v = std::fabs(distance(p, ich) - (jagd.zeit > 60.0f ? 4.0f : 11.0f)) + rng.range(0.0f, 7.0f);
                if (v < wert) { wert = v; best = p; }
            }
            jagd.punkt = 0;
            if (!haus.weg(w.ort, best, jagd.pfad)) jagd.pfad.clear();
            if (rng.chance(0.5f)) {
                jagd.art = SUCHE_LAUSCHT;
                jagd.zeit = 0.0f;
                if (rng.chance(0.5f)) klang(SFX_LULLABY, w.kopf(), 0.55f, 0.8f);
            }
        }
        gehen(w, jagd.pfad, jagd.punkt, 1.05f * gemuet, dt, true);
        if (jagd.zeit > 150.0f && d > 9.0f && !imBlick(w.kopf(), 0.1f)) { jagd.art = SUCHE_FORT; w.da = false; jagd.ruhe = 25.0f; }
    } else if (jagd.art == SUCHE_LAUSCHT) {
        w.haltung(HALTUNG_HORCHEN);
        w.tempo = 0.0f;
        if (jagd.zeit > 4.5f) { jagd.art = SUCHE_STREIFE; jagd.zeit = 0.0f; }
    } else if (jagd.art == SUCHE_HORCHT) {
        w.haltung(HALTUNG_GEHEN);
        lenken(jagd.ziel);
        gehen(w, jagd.pfad, jagd.punkt, 1.75f * gemuet, dt, true);
        if (jagd.punkt >= jagd.pfad.size() || jagd.zeit > 22.0f) { jagd.art = SUCHE_LAUSCHT; jagd.zeit = 0.0f; }
    } else if (jagd.art == SUCHE_JAGT) {
        w.haltung(HALTUNG_RENNEN);
        if (flucht) { jagd.ziel = ich; jagd.zeit = 0.0f; }
        lenken(jagd.ziel);
        float v = flucht ? (d > 12.0f ? 3.3f : 2.75f) : 2.95f;
        gehen(w, jagd.pfad, jagd.punkt, v * gemuet, dt, false);
        if (!flucht && (jagd.punkt >= jagd.pfad.size() || jagd.zeit > 9.0f)) { jagd.art = SUCHE_LAUSCHT; jagd.zeit = 0.0f; klang(SFX_BREATH_CLOSE, w.kopf(), 0.9f); }
    }

    jagd.schritt += w.tempo * dt;
    if (jagd.schritt > (jagd.art == SUCHE_JAGT ? 1.15f : 0.72f)) {
        jagd.schritt = 0.0f;
        klang(ebeneJetzt == EBENE_KELLER ? SFX_STEP_CONCRETE : SFX_STEP_TILE, w.ort, jagd.art == SUCHE_JAGT ? 1.0f : 0.55f, 0.78f);
    }

    bool offen = haus.welt.lineOfSight(w.kopf() - Vec3(0, 0.3f, 0), spieler.eyePosition());
    if (versteck >= 0) {
        if (d < 2.2f && jagd.art != SUCHE_STREIFE && jagd.art != SUCHE_LAUSCHT) { jagd.art = SUCHE_LAUSCHT; jagd.zeit = 0.0f; }
    } else if (fahrt < 0.0f && offen) {
        float reich = jagd.art == SUCHE_JAGT ? 1.25f : 0.95f;
        if (d < reich) { fangen("nachtschwester"); return; }
        if (d < 2.3f && jagd.art != SUCHE_JAGT && !spieler.isCrouching() && spieler.isMoving()) geraeusch(ich, 6.0f);
    }
    if (d < 7.0f && offen) lampe.disturb(0.02f);
}

void Klinik::verbundeneAufstellen(int e) {
    starre.clear();
    auto stellen = [&](float x, float z, float b) {
        Verbundener v;
        v.w.setzen(haus, "verbunden", haus.freierPlatz(Vec3(x, bodenhoehe(e), z)), b, HALTUNG_STEHEN);
        v.w.starr = true;
        starre.push_back(v);
    };
    if (e == EBENE_STATION && stand.karte) stellen(7.2f, 20.0f, 0.0f);
    if (e == EBENE_CHIRURGIE) { stellen(36.0f, 3.0f, PI); stellen(6.0f, 21.5f, 0.6f); }
    if (e == EBENE_ERD) { stellen(19.6f, 2.2f, PI); stellen(37.5f, 2.4f, PI); }
    if (e == EBENE_KELLER && !stand.telefon) { stellen(18.4f, 2.0f, PI); stellen(18.8f, 22.0f, 0.0f); }
    if (e == EBENE_PARK && stand.telefon) { stellen(24.8f, 9.0f, -HALF_PI); stellen(9.0f, 14.0f, HALF_PI); stellen(19.6f, 21.6f, 0.0f); stellen(12.5f, 10.2f, PI); stellen(30.5f, 17.0f, -HALF_PI); }
}

bool Klinik::imBlick(const Vec3& p, float rand) const {
    Vec3 d = p - spieler.eyePosition();
    float l = length(d);
    if (l < 0.3f) return true;
    if (dot(d / l, spieler.forward()) < 0.62f - rand) return false;
    return haus.welt.lineOfSight(spieler.eyePosition(), p);
}

void Klinik::verbundeneSchritt(float dt) {
    Vec3 ich = spieler.position();
    for (Verbundener& v : starre) {
        if (!v.w.da) continue;
        float d = distance(v.w.ort, ich);
        int raum = haus.raumBei(v.w.ort);
        bool gesehen = imBlick(v.w.kopf(), 0.0f) || imBlick(v.w.ort + Vec3(0, 0.9f, 0), 0.0f);
        if (!v.wach) {
            if (gesehen && d < 11.0f) {
                v.wach = true;
                audio->play2D(SFX_STING_LOW, 0.35f, 1.1f);
            }
            continue;
        }
        if (gesehen || versteck >= 0 || schreck.art >= 0 || (d > 13.0f && ebeneJetzt != EBENE_PARK)) { v.w.starr = true; v.w.tempo = 0.0f; continue; }
        v.w.starr = false;
        v.w.haltung(d < 2.6f ? HALTUNG_GREIFEN : HALTUNG_GEHEN);
        v.pfadZeit -= dt;
        if (v.pfadZeit <= 0.0f || v.punkt >= v.pfad.size()) {
            v.pfadZeit = 0.5f;
            v.punkt = 0;
            haus.weg(v.w.ort, ich, v.pfad);
        }
        gehen(v.w, v.pfad, v.punkt, (wahl.schwer == 0 ? 1.0f : wahl.schwer == 2 ? 2.0f : 1.5f), dt, true);
        v.schritt += v.w.tempo * dt;
        if (v.schritt > 0.7f) { v.schritt = 0.0f; klang(SFX_SCRATCH, v.w.ort, 0.35f, 1.3f); }
        v.w.aktualisieren(dt);
        if (d < 0.95f && haus.welt.lineOfSight(v.w.kopf(), spieler.eyePosition())) {
            v.w.da = false;
            schreck = Schreck();
            schreck.art = SPRUNG;
            schreck.marke = -1;
            schreck.gestalt = "verbunden";
            schreck.t = 0.75f;
            schreck.stufe = 0;
            lampe.setBattery(std::max(0.10f, lampe.batteryLevel() - 0.2f));
            geraeusch(ich, 12.0f);
        }
        (void)raum;
    }
}

void Klinik::fangen(const std::string& art) {
    if (lage != Lage::Spiel) return;
    lage = Lage::Tod;
    lageZeit = 0.0f;
    stand.tode++;
    gesichert.tode = stand.tode;
    todText = art == "nachtschwester" ? "Sie hat dich gehört." : "Du hast weggesehen.";
    schreck = Schreck();
    Vec3 v = spieler.flatForward();
    Vec3 p = spieler.position() + v * 0.95f;
    jagd.w.setzen(haus, "nachtschwester", p, 0.0f, HALTUNG_GREIFEN);
    jagd.w.hinschauen(spieler.position());
    schrei(1.0f);
    audio->play2D(SFX_SCREAM, 1.0f, 0.92f);
    spieler.setMovementLock(true);
    lampeTot = 0.0f;
}

Vec3 Klinik::vorSpieler(float weit) const {
    Vec3 von = spieler.position() + Vec3(0, 1.0f, 0);
    Vec3 v = spieler.flatForward();
    RayHit h = haus.welt.raycast(von, v, weit + 0.4f, COL_TRIGGER | COL_CHARACTER);
    float l = h.hit ? std::max(0.8f, h.distance - 0.4f) : weit;
    return spieler.position() + v * l;
}

void Klinik::schrei(float stark) {
    audio->play2D(SFX_SLAM_HIT, stark, 1.0f);
    audio->play2D(SFX_STING_HIGH, 0.8f * stark, 1.0f);
    spieler.addShake(0.34f * stark, 0.9f);
    schock = 1.0f;
    weiss = 0.55f * stark;
}

void Klinik::schreckPruefen() {
    if (schreck.art >= 0 || schreckRuhe > 0.0f || stand.telefon || versteck >= 0 || !stand.lampe) return;
    if (jagd.art == SUCHE_JAGT || (jagd.w.da && distance(jagd.w.ort, spieler.position()) < 6.0f)) return;
    for (size_t k = 0; k < sizeof(SCHRECKEN) / sizeof(SCHRECKEN[0]); k++) {
        if (SCHRECKEN[k].ebene != ebeneJetzt || (stand.schrecken & (1u << k))) continue;
        const Marke* m = nullptr;
        for (int i : schreckMarken) {
            const Marke& q = haus.plan.marken[(size_t)i];
            if (q.ebene == ebeneJetzt && q.name == SCHRECKEN[k].name) m = &q;
        }
        if (!m) continue;
        float d = distance(Vec3(m->ort.x, spieler.position().y, m->ort.z), spieler.position());
        bool flur = std::string(SCHRECKEN[k].name).rfind("gang", 0) == 0;
        int raum = haus.raumBei(m->ort);
        if (flur ? d > 1.9f : (raum != raumJetzt || d > 5.2f)) continue;
        if (raum != raumJetzt) continue;
        if (SCHRECKEN[k].art == STEHTAUF && d > 3.8f) continue;
        schreckStarten((int)k);
        return;
    }
}

void Klinik::schreckStarten(int k) {
    const Zuordnung& z = SCHRECKEN[k];
    stand.schrecken |= 1u << k;
    schreck = Schreck();
    schreck.art = z.art;
    schreck.marke = k;
    schreck.gestalt = z.wer;
    Vec3 ich = spieler.position(), v = spieler.flatForward();
    bool flur = std::string(z.name).rfind("gang", 0) == 0;
    float y = bodenhoehe(ebeneJetzt);
    float richtung = v.x >= 0 ? 1.0f : -1.0f;

    if (z.art == LAEUFER) {
        Vec3 a, b;
        if (flur) {
            float best = 1e9f;
            int tuer = -1;
            for (size_t i = 0; i < haus.tueren.size(); i++) {
                const TuerPlan& t = haus.plan.tueren[i];
                if (t.ebene != ebeneJetzt || !t.laengsX || haus.tueren[i].gesperrt || t.art == "aufzug" || t.art == "eingang") continue;
                float w = std::fabs((t.x - ich.x) * richtung - 9.0f);
                if (w < best) { best = w; tuer = (int)i; }
            }
            if (tuer < 0) { schreck.art = -1; return; }
            const TuerPlan& t = haus.plan.tueren[(size_t)tuer];
            a = Vec3(t.x, y, t.z < 12.0f ? t.z - 0.8f : t.z + 0.8f);
            haus.tuerBewegen(tuer, true, a);
            klang(SFX_DOOR_SLAM, a, 1.0f);
            b = Vec3(clampf(t.x + richtung * 9.0f, 4.4f, 39.6f), y, 12.0f);
        } else {
            const Raum& r = haus.plan.raeume[(size_t)raumJetzt];
            a = haus.freierPlatz(Vec3(r.x0 + 1.2f, y, r.z0 + 1.6f));
            b = haus.freierPlatz(Vec3(r.x1 - 1.2f, y, r.z0 + 3.0f));
        }
        Wesen w;
        w.setzen(haus, z.wer, a, richtung > 0 ? HALF_PI : -HALF_PI, HALTUNG_RENNEN);
        schreck.wesen.push_back(w);
        haus.weg(a, b, schreck.pfad);
        audio->play2D(SFX_STING_HIGH, 0.9f, 1.0f);
        spieler.addShake(0.12f, 0.4f);
    } else if (z.art == LICHTER) {
        float fern = clampf(ich.x + richtung * 13.0f, 4.6f, 39.4f);
        Wesen w;
        w.setzen(haus, z.wer, haus.freierPlatz(Vec3(fern, y, 12.0f)), 0.0f, HALTUNG_STEHEN);
        w.hinschauen(ich);
        schreck.wesen.push_back(w);
        for (size_t i = 0; i < haus.lampen.size(); i++)
            if (haus.lampen[i].raum == raumJetzt) schreck.lampen.push_back((int)i);
        std::sort(schreck.lampen.begin(), schreck.lampen.end(), [&](int a, int b) {
            return std::fabs(haus.plan.lampen[(size_t)a].ort.x - ich.x) > std::fabs(haus.plan.lampen[(size_t)b].ort.x - ich.x);
        });
        audio->play2D(SFX_STING_LOW, 0.5f, 0.9f);
    } else if (z.art == TUERSCHLAG) {
        float best = 1e9f;
        for (size_t i = 0; i < haus.tueren.size(); i++) {
            const TuerPlan& t = haus.plan.tueren[i];
            if (t.ebene != ebeneJetzt || t.art == "offen" || t.art == "eingang" || t.art == "aufzug") continue;
            float d = distance(haus.tueren[i].mitte, ich);
            float hinten = dot(haus.tueren[i].mitte - ich, v) > 0 ? 4.0f : 0.0f;
            if (d + hinten < best && d > 1.4f) { best = d + hinten; schreck.tuer = (int)i; }
        }
        if (schreck.tuer < 0) { schreck.art = -1; return; }
    } else if (z.art == HINTER) {
        klang(SFX_WHISPER, ich - v * 1.4f + Vec3(0, 1.6f, 0), 1.0f, 1.0f);
        Wesen w;
        w.setzen(haus, z.wer, haus.freierPlatz(ich - v * 1.7f), 0.0f, HALTUNG_STEHEN);
        schreck.wesen.push_back(w);
    } else if (z.art == ROLLT) {
        Vec3 a;
        if (flur) a = haus.freierPlatz(Vec3(clampf(ich.x + richtung * 11.0f, 4.6f, 39.4f), y, 12.0f));
        else {
            const Raum& r = haus.plan.raeume[(size_t)raumJetzt];
            a = haus.freierPlatz(Vec3((r.x0 + r.x1) * 0.5f, y, r.z0 + 1.6f));
        }
        haus.weg(a, ich, schreck.pfad);
        schreck.ort = a;
        klang(SFX_WHEELCHAIR, a, 1.0f, 1.0f);
        klang(SFX_LULLABY, a, 0.7f, 1.15f);
    } else if (z.art == KLOPFEN) {
        schreck.ort = haus.freierPlatz(Vec3(8.9f, y, 22.0f));
    }
}

void Klinik::schreckEnde() {
    schreck = Schreck();
    schreckRuhe = wahl.schwer == 2 ? 7.0f : 12.0f;
}

void Klinik::schreckSchritt(float dt) {
    schreckRuhe = std::max(0.0f, schreckRuhe - dt);
    if (schreck.art < 0) return;
    Schreck& s = schreck;
    s.t += dt;
    s.gesamt += dt;
    Vec3 ich = spieler.position();
    for (Wesen& w : s.wesen) w.aktualisieren(dt);
    auto dunkel = [&](float dauer) {
        haus.lichtAus(raumJetzt, dauer);
        lampeTot = std::max(lampeTot, dauer * 0.8f);
    };
    auto anspringen = [&](const std::string& wer) {
        Wesen w;
        w.setzen(haus, wer, vorSpieler(2.1f), 0.0f, HALTUNG_GREIFEN);
        w.hinschauen(ich);
        s.wesen.clear();
        s.wesen.push_back(w);
        lampeTot = 0.0f;
        schrei(1.0f);
        audio->play2D(SFX_SCREAM, 0.95f, wer == "chirurg" ? 0.75f : 1.05f);
    };
    auto naeher = [&]() {
        if (s.wesen.empty()) return;
        Vec3 z = ich + spieler.flatForward() * 0.85f;
        s.wesen[0].ort = expDampV(s.wesen[0].ort, Vec3(z.x, ich.y, z.z), 7.0f, dt);
        s.wesen[0].hinschauen(ich);
        spieler.forceLookAt(s.wesen[0].kopf(), dt * 6.0f);
    };

    switch (s.art) {
    case SPRUNG:
        if (s.stufe == 0) {
            if (s.gesamt <= dt * 1.5f) { dunkel(1.7f); audio->play2D(SFX_LIGHT_POP, 0.9f, 1.0f); klang(SFX_BREATH_CLOSE, ich + Vec3(0, 1.6f, 0), 1.0f); }
            if (s.t > 1.15f) { anspringen(s.gestalt); s.stufe = 1; s.t = 0; }
        } else {
            naeher();
            if (s.t > 0.85f) { dunkel(0.5f); schreckEnde(); }
        }
        break;
    case KLOPFEN:
        if (s.stufe < 4) {
            if (s.t > 0.75f - s.stufe * 0.12f) { s.t = 0; s.stufe++; klang(SFX_SLAM_HIT, s.ort, 0.7f + s.stufe * 0.1f, 1.3f); spieler.addShake(0.05f * s.stufe, 0.25f); }
        } else {
            s.art = SPRUNG;
            s.stufe = 0;
            s.t = 0;
            s.gesamt = 0;
        }
        break;
    case LAEUFER:
        gehen(s.wesen[0], s.pfad, s.punkt, 4.3f, dt, false);
        if (std::fmod(s.t, 0.27f) < dt) klang(SFX_STEP_LINO, s.wesen[0].ort, 1.0f, 1.0f);
        if (s.punkt >= s.pfad.size() || s.t > 5.0f) {
            for (size_t i = 0; i < haus.lampen.size(); i++)
                if (haus.lampen[i].raum == raumJetzt && distance(haus.plan.lampen[i].ort, s.wesen[0].ort) < 7.0f) haus.lampeAus((int)i, 2.5f);
            klang(SFX_LIGHT_POP, s.wesen[0].ort, 1.0f);
            klang(SFX_LAUGH, s.wesen[0].ort, 0.8f, 0.9f);
            schreckEnde();
        }
        break;
    case LICHTER:
        if (s.stufe == 0) {
            size_t n = (size_t)(s.t / 0.38f);
            if (n > s.punkt && s.punkt < s.lampen.size()) {
                haus.lampeAus(s.lampen[s.punkt], 30.0f);
                klang(SFX_LIGHT_POP, haus.plan.lampen[(size_t)s.lampen[s.punkt]].ort, 1.0f, 0.8f + 0.05f * s.punkt);
                s.punkt++;
            }
            if (s.punkt >= s.lampen.size() || s.t > 4.0f) { s.stufe = 1; s.t = 0; lampeTot = 1.5f; s.wesen.clear(); klang(SFX_BREATH_CLOSE, ich + Vec3(0, 1.6f, 0), 1.0f); }
        } else if (s.stufe == 1) {
            if (s.t > 1.4f) { anspringen(s.gestalt); s.stufe = 2; s.t = 0; }
        } else {
            naeher();
            if (s.t > 0.75f) {
                for (int i : s.lampen) haus.lampen[(size_t)i].sperre = 0.8f;
                lampeTot = 0.5f;
                schreckEnde();
            }
        }
        break;
    case TUERSCHLAG: {
        TuerStand& t = haus.tueren[(size_t)s.tuer];
        if (s.stufe == 0) {
            if (t.ziel > 0.5f) { t.ziel = 0.0f; t.auf = 0.25f; }
            klang(SFX_DOOR_SLAM, t.mitte + Vec3(0, 1, 0), 1.0f, 0.9f);
            audio->play2D(SFX_SLAM_HIT, 0.8f, 0.9f);
            spieler.addShake(0.2f, 0.5f);
            schock = 0.7f;
            s.stufe = 1;
            s.t = 0;
        } else if (s.t > 0.9f && s.stufe < 5) {
            s.t = 0.9f - (0.55f - s.stufe * 0.06f);
            s.stufe++;
            t.ruettel = 1.0f;
            klang(SFX_DOOR_LOCKED, t.mitte + Vec3(0, 1, 0), 1.0f, 0.7f);
            klang(SFX_SLAM_HIT, t.mitte + Vec3(0, 1, 0), 0.55f, 1.5f);
        } else if (s.stufe >= 5 && s.t > 1.6f) {
            klang(SFX_VOICE_FAR, t.mitte + Vec3(0, 1, 0), 0.8f);
            schreckEnde();
        }
        break;
    }
    case HINTER: {
        Wesen& w = s.wesen[0];
        Vec3 r = w.ort - ich;
        r.y = 0;
        float blick = dot(normalize(r), spieler.flatForward());
        if (s.stufe == 0) {
            if (blick < 0.1f) {
                Vec3 z = haus.freierPlatz(ich - spieler.flatForward() * 1.6f);
                if (distance(z, ich) < 2.6f && haus.raumBei(z) == raumJetzt) w.ort = z;
                w.hinschauen(ich);
                if (std::fmod(s.t, 1.9f) < dt) klang(SFX_BREATH_CLOSE, w.kopf(), 0.8f);
            } else if (blick > 0.55f) {
                s.stufe = 1;
                s.t = 0;
                audio->play2D(SFX_STING_HIGH, 1.0f, 0.9f);
                spieler.addShake(0.12f, 0.4f);
            }
            if (s.t > 11.0f) schreckEnde();
        } else if (s.stufe == 1) {
            if (s.t > 0.45f) { std::string wer = s.gestalt; Vec3 o = w.ort; anspringen(wer); s.wesen[0].ort = o; s.stufe = 2; s.t = 0; }
        } else {
            naeher();
            if (s.t > 0.65f) { dunkel(0.7f); schreckEnde(); }
        }
        break;
    }
    case SITZENDE: {
        float nah = 1e9f;
        for (size_t i = 0; i < statisten.size(); i++) if (statistMarke[i] == s.marke) nah = std::min(nah, distance(statisten[i].ort, ich));
        for (size_t i = 0; i < statisten.size(); i++) if (statistMarke[i] == s.marke && std::fmod(s.t, 1.0f) < dt) klang(SFX_BONE_CRACK, statisten[i].kopf(), 0.2f, 1.2f);
        if (s.stufe == 0 && (nah < 2.3f || s.t > 9.0f)) {
            s.stufe = 1;
            s.t = 0;
            dunkel(1.3f);
            audio->play2D(SFX_LIGHT_POP, 1.0f, 0.8f);
            for (size_t i = 0; i < statisten.size(); i++) if (statistMarke[i] == s.marke) statisten[i].da = false;
        } else if (s.stufe == 1 && s.t > 1.0f) {
            for (int i = 0; i < 5; i++) {
                float a = spieler.yawAngle() + (i - 2) * 0.55f;
                Vec3 p = ich + Vec3(std::sin(a), 0, -std::cos(a)) * (1.5f + 0.25f * (i % 2));
                Wesen w;
                w.setzen(haus, s.gestalt, p, 0.0f, HALTUNG_GREIFEN);
                w.hinschauen(ich);
                s.wesen.push_back(w);
            }
            schrei(1.0f);
            audio->play2D(SFX_SCREECH, 1.0f, 0.9f);
            s.stufe = 2;
            s.t = 0;
        } else if (s.stufe == 2 && s.t > 0.8f) {
            dunkel(0.6f);
            schreckEnde();
        }
        break;
    }
    case ROLLT: {
        if (s.punkt < s.pfad.size() && distance(s.ort, ich) > 1.5f) {
            Vec3 d = s.pfad[s.punkt] - s.ort;
            d.y = 0;
            float l = length(d), v = 2.6f * dt;
            if (l < v + 0.03f) s.punkt++;
            else s.ort += d * (v / l);
        } else if (s.stufe == 0) {
            s.stufe = 1;
            s.t = 0;
            klang(SFX_LAUGH, s.ort + Vec3(0, 0.8f, 0), 1.0f, 1.1f);
            audio->play2D(SFX_STING_LOW, 0.7f, 1.2f);
        }
        if (s.stufe == 0 && s.t > 9.0f) { s.stufe = 1; s.t = 0; }
        if (s.stufe == 1 && s.t > 2.4f) { dunkel(0.9f); audio->play2D(SFX_LIGHT_POP, 1.0f, 1.0f); s.stufe = 2; s.t = 0; }
        if (s.stufe == 2 && s.t > 0.5f) { klang(SFX_WHEELCHAIR, ich - spieler.flatForward() * 2.0f, 0.7f, 1.2f); schreckEnde(); }
        break;
    }
    case STEHTAUF: {
        Wesen* w = nullptr;
        for (size_t i = 0; i < statisten.size(); i++) if (statistMarke[i] == s.marke) w = &statisten[i];
        if (!w) { schreckEnde(); break; }
        if (s.stufe == 0) {
            w->haltung(HALTUNG_STEHEN);
            w->blick = wrapAngle(w->blick + wrapAngle(std::atan2(ich.x - w->ort.x, -(ich.z - w->ort.z)) - w->blick) * dt * 2.5f);
            if (std::fmod(s.t, 0.45f) < dt) klang(SFX_BONE_CRACK, w->kopf(), 1.0f, 0.8f);
            if (s.t > 2.3f) { dunkel(1.2f); w->da = false; audio->play2D(SFX_LIGHT_POP, 1.0f, 1.0f); s.stufe = 1; s.t = 0; }
        } else if (s.stufe == 1 && s.t > 0.95f) {
            anspringen(s.gestalt);
            s.stufe = 2;
            s.t = 0;
        } else if (s.stufe == 2) {
            naeher();
            if (s.t > 0.7f) { dunkel(0.5f); schreckEnde(); }
        }
        break;
    }
    default: schreckEnde(); break;
    }
}

Klinik::Greifbar Klinik::suchen() const {
    Greifbar best;
    if (versteck >= 0) {
        best.art = Greifbar::SPIND;
        best.index = versteck;
        best.ort = spieler.eyePosition() + spieler.forward();
        best.text = "Spind verlassen";
        return best;
    }
    Vec3 auge = spieler.eyePosition(), v = spieler.forward();
    float wert = 0.0f;
    auto pruefen = [&](Greifbar::Art art, int i, const Vec3& p, float weit, float eng, const std::string& text) {
        Vec3 d = p - auge;
        float l = length(d);
        if (l > weit) return;
        float c = l > 0.05f ? dot(d / l, v) : 1.0f;
        if (c < eng) return;
        float w = c * 2.0f - l * 0.25f + (art == Greifbar::TUER ? 0.0f : 0.35f);
        if (w <= wert) return;
        wert = w;
        best.art = art;
        best.index = i;
        best.ort = p;
        best.text = text;
    };
    int e = ebeneJetzt;
    for (size_t i = 0; i < haus.tueren.size(); i++) {
        const TuerPlan& t = haus.plan.tueren[i];
        const TuerStand& s = haus.tueren[i];
        if (t.ebene != e || t.art == "offen") continue;
        Vec3 p = s.mitte + Vec3(0, 1.15f, 0);
        Vec3 quer = t.laengsX ? Vec3(1, 0, 0) : Vec3(0, 0, 1);
        float seite = clampf(dot(auge - p, quer), -t.breit * 0.4f, t.breit * 0.4f);
        p += quer * seite;
        p.y = clampf(auge.y + v.y * 1.2f, s.mitte.y + 0.5f, s.mitte.y + 1.9f);
        bool lift = t.art == "aufzug";
        pruefen(Greifbar::TUER, (int)i, p, 2.0f, 0.74f, s.gesperrt ? (lift ? "Aufzug rufen" : "Tür öffnen") : lift ? "Aufzug rufen" : s.ziel > 0.5f ? "Tür schließen" : "Tür öffnen");
    }
    for (size_t i = 0; i < haus.plan.marken.size(); i++) {
        const Marke& m = haus.plan.marken[i];
        if (m.ebene != e) continue;
        if (m.art == "ding") {
            bool da = true;
            const char* text = "";
            if (m.name == "taschenlampe") { da = !stand.lampe; text = "Taschenlampe nehmen"; }
            else if (m.name == "karte") { da = !stand.karte; text = "Schlüsselkarte nehmen"; }
            else if (m.name == "sicherung") { da = !(stand.sicherungen & (1 << (m.wert - 1))); text = "Sicherung nehmen"; }
            else if (m.name == "kellerschluessel") { da = !stand.schluessel; text = "Kellerschlüssel nehmen"; }
            else if (m.name == "rekorder") { pruefen(Greifbar::REKORDER, (int)i, m.ort, 2.2f, 0.90f, "Tonband abspielen"); continue; }
            else if (m.name.rfind("batterie", 0) == 0) { int b = m.name == "batterie" ? 1 : m.name == "batterie2" ? 2 : 4; da = !(stand.batterien & b); text = "Batterien nehmen"; }
            if (da) pruefen(Greifbar::DING, (int)i, m.ort, 2.3f, 0.88f, text);
        } else if (m.art == "zettel") {
            pruefen(Greifbar::ZETTEL, (int)i, m.ort, 2.2f, 0.90f, "Lesen");
        } else if (m.art == "kasten" && !stand.eingesetzt) {
            pruefen(Greifbar::KASTEN, (int)i, m.ort + Vec3(0, 1.35f, 0), 2.2f, 0.80f, stand.sicherungen == 7 ? "Sicherungen einsetzen" : "Sicherungskasten ansehen");
        } else if (m.art == "hebel" && !stand.strom) {
            pruefen(Greifbar::HEBEL, (int)i, m.ort, 2.5f, 0.78f, "Generator starten");
        } else if (m.art == "band" && !stand.telefon) {
            pruefen(Greifbar::TELEFON, (int)i, m.ort, 2.4f, 0.84f, "Abheben");
        } else if (m.art == "auto" && (stand.telefon || stand.lampe)) {
            pruefen(Greifbar::AUTO, (int)i, m.ort + Vec3(-0.6f, 1.0f, 0), 2.6f, 0.62f, stand.telefon ? "Motor starten" : "Einsteigen");
        }
    }
    for (size_t i = 0; i < haus.plan.dinge.size(); i++) {
        const DingPlan& d = haus.plan.dinge[i];
        if (d.id != "versteck" || d.ebene != e) continue;
        Vec3 vorn(std::sin(d.dreh), 0, std::cos(d.dreh));
        pruefen(Greifbar::SPIND, (int)i, d.ort + vorn * 0.3f + Vec3(0, 1.2f, 0), 1.9f, 0.72f, "Verstecken");
    }
    return best;
}

void Klinik::nehmen(const Marke& m) {
    audio->play2D(SFX_PICKUP, 0.7f, 1.0f);
    if (m.name == "taschenlampe") {
        stand.lampe = true;
        lampe.setOn(true);
        meldung("Taschenlampe: F schaltet sie ein und aus");
        klang(SFX_DOOR_SLAM, Vec3(BREIT, 13.0f, 12.0f), 1.0f, 0.7f);
        klang(SFX_THUNDER, Vec3(30, 20, 40), 1.0f, 1.0f);
        umwelt.deckLicht = 0.0f;
        lampeTot = 0.7f;
        spieler.addShake(0.1f, 0.5f);
        blitz = 1.0f;
        sagen("Hinter dir ist die Schranke heruntergekracht. Der Wagen springt nicht mehr an.", 5.0f);
    } else if (m.name == "karte") {
        stand.karte = true;
        meldung("Schlüsselkarte: öffnet das Treppenhaus Ost");
        for (size_t i = 0; i < haus.tueren.size(); i++) if (haus.plan.tueren[i].schloss == "karte") haus.tueren[i].gesperrt = false;
        jagd.w.setzen(haus, "nachtschwester", Vec3(22.0f, bodenhoehe(EBENE_STATION), 11.4f), 0.0f, HALTUNG_STEHEN);
        jagd.w.hinschauen(spieler.position());
        jagd.art = SUCHE_LAUSCHT;
        jagd.zeit = 0.5f;
        haus.tuerBewegen(5, true, jagd.w.ort);
        klang(SFX_DOOR_CREAK, Vec3(22.0f, bodenhoehe(EBENE_STATION) + 1.0f, 10.5f), 1.0f, 0.8f);
        audio->play2D(SFX_STING_LOW, 0.8f, 0.9f);
        sagen("Da steht jemand in der Tür. Sie sieht dich nicht. Sie lauscht.", 4.5f);
        sagen("Hocke dich hin (Strg) und bleib leise.", 4.5f);
    } else if (m.name == "sicherung") {
        stand.sicherungen |= 1 << (m.wert - 1);
        int z = (stand.sicherungen & 1) + ((stand.sicherungen >> 1) & 1) + ((stand.sicherungen >> 2) & 1);
        meldung("Sicherung " + std::to_string(z) + " von 3");
        geraeusch(m.ort, 9.0f);
    } else if (m.name == "kellerschluessel") {
        stand.schluessel = true;
        meldung("Kellerschlüssel: Treppenhaus West im Erdgeschoss");
        for (size_t i = 0; i < haus.tueren.size(); i++) if (haus.plan.tueren[i].schloss == "keller") haus.tueren[i].gesperrt = false;
    } else {
        stand.batterien |= m.name == "batterie" ? 1 : m.name == "batterie2" ? 2 : 4;
        lampe.addSpare(1);
        meldung("Batterien: R legt neue ein");
    }
    sichern(spieler.position(), spieler.yawAngle());
}

void Klinik::benutzen(const Greifbar& g) {
    Vec3 ich = spieler.position();
    if (g.art == Greifbar::TUER) {
        TuerStand& t = haus.tueren[(size_t)g.index];
        const TuerPlan& p = haus.plan.tueren[(size_t)g.index];
        Vec3 o = t.mitte + Vec3(0, 1.1f, 0);
        if (p.art == "aufzug") {
            if (!stand.strom) { klang(SFX_CLICK, o, 1.0f); meldung("Kein Strom. Der Aufzug steht still."); return; }
            if (t.ziel > 0.5f || aufzugRuf >= 0.0f) return;
            klang(SFX_CLICK, o, 1.0f);
            rufEbene = p.ebene;
            aufzugRuf = aufzugEbene == p.ebene ? 0.2f : 2.6f;
            if (aufzugRuf > 1.0f) klang(SFX_ELEVATOR_HUM, o, 0.7f);
            return;
        }
        if (t.gesperrt) {
            klang(SFX_DOOR_LOCKED, o, 1.0f);
            t.ruettel = 0.7f;
            geraeusch(o, 7.0f);
            meldung(p.schloss == "karte" ? "Das Schloss will eine Schlüsselkarte." : p.schloss == "keller" ? "Abgeschlossen. Kellerschlüssel fehlt." :
                    p.schloss == "kette" ? "Von außen mit einer Kette gesichert." : "Von der anderen Seite verriegelt.");
            return;
        }
        bool auf = t.ziel < 0.5f;
        haus.tuerBewegen(g.index, auf, ich);
        bool leise = spieler.isCrouching();
        klang(auf ? SFX_DOOR_OPEN : SFX_DOOR_CLOSE, o, leise ? 0.35f : 0.8f);
        geraeusch(o, leise ? 2.5f : 7.0f);
    } else if (g.art == Greifbar::DING) {
        nehmen(haus.plan.marken[(size_t)g.index]);
    } else if (g.art == Greifbar::ZETTEL) {
        const Marke& m = haus.plan.marken[(size_t)g.index];
        lesend = clampi(m.wert, 0, 4);
        rekorderText = false;
        bool neu = !(stand.zettel & (1 << lesend));
        stand.zettel |= 1 << lesend;
        audio->play2D(SFX_PAPER, 0.6f, 1.0f);
        lage = Lage::Lesen;
        lageZeit = 0.0f;
        if (neu) sichern(ich, spieler.yawAngle());
    } else if (g.art == Greifbar::REKORDER) {
        stand.rekorder = true;
        audio->play2D(SFX_TAPE_HISS, 0.5f, 1.0f);
        klang(SFX_WHISPER, g.ort, 1.0f, 0.8f);
        rekorderText = true;
        lesend = -1;
        lage = Lage::Lesen;
        lageZeit = 0.0f;
        geraeusch(g.ort, 8.0f);
    } else if (g.art == Greifbar::KASTEN) {
        if (stand.sicherungen != 7) { klang(SFX_CLICK, g.ort, 1.0f); meldung("Drei Steckplätze sind leer."); return; }
        stand.eingesetzt = true;
        klang(SFX_FUSE, g.ort, 1.0f);
        klang(SFX_LIGHT_BUZZ, g.ort, 0.8f);
        meldung("Alle drei Sicherungen sitzen.");
        sichern(ich, spieler.yawAngle());
    } else if (g.art == Greifbar::HEBEL) {
        klang(SFX_SWITCH, g.ort, 1.0f, 0.6f);
        if (!stand.eingesetzt) { meldung("Nichts. Erst müssen die Sicherungen in den Kasten."); return; }
        stand.strom = true;
        umwelt.strom = true;
        for (size_t i = 0; i < haus.tueren.size(); i++) if (haus.plan.tueren[i].schloss == "strom") haus.tueren[i].gesperrt = false;
        klang(SFX_CAR_FAIL, g.ort, 1.0f, 0.6f);
        haus.lichtAus(raumJetzt, 1.4f);
        spieler.addShake(0.08f, 1.2f);
        geraeusch(g.ort, 30.0f);
        sagen("Das Licht geht an. Irgendwo hinten klingelt ein Telefon.", 5.0f);
        klingel = 1.5f;
        sichern(ich, spieler.yawAngle());
    } else if (g.art == Greifbar::TELEFON) {
        if (!stand.strom) { klang(SFX_CLICK, g.ort, 1.0f); meldung("Die Leitung ist tot. Hier unten fehlt der Strom."); return; }
        stand.telefon = true;
        stand.geantwortet = stand.zettel == 31;
        gutesEnde = stand.geantwortet;
        umwelt.alarm = true;
        klang(SFX_CLICK, g.ort, 1.0f);
        if (gutesEnde) {
            sagen("Eine Kinderstimme: \"Bist du da?\"", 3.2f);
            sagen("Du sagst: \"Ich bin da. Ich hol dich raus.\"", 3.2f);
            sagen("\"Dann lauf. Sie hört uns beide.\"", 3.0f);
        } else {
            sagen("Eine Kinderstimme: \"Bist du da?\" Du bekommst kein Wort heraus.", 3.6f);
            sagen("\"Dann lauf. Sie hat dich gehört.\"", 3.0f);
        }
        PlayParams p;
        p.spatial = false;
        p.looping = true;
        p.volume = 0.20f;
        tonAlarm = audio->play(SFX_ALARM, p);
        audio->play2D(SFX_STING_HIGH, 0.9f, 0.8f);
        starre.clear();
        schreck = Schreck();
        jagd.art = SUCHE_FORT;
        jagd.w.da = false;
        jagd.ruhe = 2.6f;
        aufzugEbene = EBENE_KELLER;
        for (size_t i = 0; i < haus.tueren.size(); i++)
            if (haus.plan.tueren[i].art == "aufzug" && haus.plan.tueren[i].ebene == EBENE_KELLER) haus.tuerBewegen((int)i, true, ich);
        aufzugOffen = 60.0f;
    } else if (g.art == Greifbar::SPIND) {
        const DingPlan& d = haus.plan.dinge[(size_t)g.index];
        Vec3 vorn(std::sin(d.dreh), 0, std::cos(d.dreh));
        klang(SFX_DRAWER, d.ort + Vec3(0, 1, 0), 0.5f, 0.7f);
        if (versteck >= 0) {
            versteck = -1;
            spieler.setPosition(haus.freierPlatz(d.ort + vorn * 0.85f));
            spieler.setMovementLock(false);
            return;
        }
        if (jagd.art == SUCHE_JAGT && distance(jagd.w.ort, ich) < 3.0f) { meldung("Zu spät, sie ist zu nah!"); return; }
        versteck = g.index;
        spieler.setPosition(d.ort + vorn * 0.02f);
        spieler.setOrientation(std::atan2(vorn.x, -vorn.z), 0.0f);
        if (jagd.art == SUCHE_JAGT) { jagd.ziel = haus.freierPlatz(ich); jagd.zeit = 5.0f; }
    } else if (g.art == Greifbar::AUTO) {
        if (!stand.telefon) { meldung("Die Batterie ist leer. Und die Schranke ist unten."); klang(SFX_CLICK, g.ort, 1.0f); return; }
        if (autoZeit >= 0.0f) return;
        autoZeit = 0.0f;
        startVersuch++;
        if (startVersuch < 3) audio->play2D(SFX_CAR_FAIL, 0.9f, 1.0f);
        else { audio->play2D(SFX_CAR_FAIL, 0.9f, 1.15f); }
    }
}

void Klinik::aufzugSchritt(const Eingabe& e, float dt) {
    auto tuerAuf = [&](int ebene, bool auf) {
        for (size_t i = 0; i < haus.tueren.size(); i++)
            if (haus.plan.tueren[i].art == "aufzug" && haus.plan.tueren[i].ebene == ebene) haus.tuerBewegen((int)i, auf, spieler.position());
    };
    Vec3 ich = spieler.position();
    bool drin = ich.x > 20.75f && ich.x < 23.25f && ich.z > 13.72f && ich.z < 16.0f;
    if (aufzugRuf >= 0.0f) {
        aufzugRuf -= dt;
        if (aufzugRuf < 0.0f) {
            if (aufzugEbene != rufEbene) tuerAuf(aufzugEbene, false);
            aufzugEbene = rufEbene;
            tuerAuf(aufzugEbene, true);
            klang(SFX_ELEVATOR_DING, Vec3(22, bodenhoehe(aufzugEbene) + 2.0f, 13.5f), 0.9f);
            aufzugOffen = 12.0f;
        }
    }
    if (aufzugOffen > 0.0f && !drin && fahrt < 0.0f) {
        aufzugOffen -= dt;
        if (aufzugOffen <= 0.0f && std::fabs(ich.x - 22.0f) + std::fabs(ich.z - 13.5f) > 1.6f) tuerAuf(aufzugEbene, false);
        else if (aufzugOffen <= 0.0f) aufzugOffen = 2.0f;
    }
    if (fahrt < 0.0f) {
        if (!drin || !stand.strom) return;
        int ziel = e.etage;
        if (stand.telefon && ebeneJetzt == EBENE_KELLER && ziel < 0 && e.benutzen) ziel = EBENE_PARK;
        if (ziel < 0 || ziel >= EBENEN || ziel == ebeneJetzt) return;
        if (stand.telefon && ziel != EBENE_PARK) { meldung("Die Knöpfe reagieren nicht. Nur das Parkdeck leuchtet."); return; }
        fahrt = 0.0f;
        fahrtZiel = ziel;
        tuerAuf(ebeneJetzt, false);
        audio->play2D(SFX_CLICK, 0.7f, 0.9f);
        audio->play2D(SFX_ELEVATOR_HUM, 0.6f, 1.0f);
        return;
    }
    float vorher = fahrt;
    fahrt += dt;
    if (fahrt > 0.3f && fahrt < 5.0f) spieler.addShake(0.012f, 0.2f);
    if (vorher < 1.0f && fahrt >= 1.0f && stand.telefon) {
        klang(SFX_SLAM_HIT, Vec3(22, spieler.position().y + 1.2f, 13.4f), 1.0f);
        klang(SFX_SCREAM, Vec3(22, spieler.position().y + 1.4f, 13.0f), 0.9f, 0.85f);
        spieler.addShake(0.2f, 0.6f);
    }
    if (vorher < 2.4f && fahrt >= 2.4f) {
        Vec3 p = spieler.position();
        p.y += bodenhoehe(fahrtZiel) - bodenhoehe(ebeneJetzt);
        spieler.setPosition(p);
        aufzugEbene = fahrtZiel;
        ebenenWechsel(fahrtZiel);
        audio->play2D(SFX_ELEVATOR_HUM, 0.5f, 0.9f);
        haus.lichtAus(haus.raumBei(p), 0.3f);
        if (stand.telefon) umwelt.deckLicht = 0.35f;
    }
    if (fahrt > 4.8f) {
        fahrt = -1.0f;
        tuerAuf(aufzugEbene, true);
        aufzugOffen = 12.0f;
        audio->play2D(SFX_ELEVATOR_DING, 0.8f, 1.0f);
        if (!stand.telefon) sichern(Vec3(22.0f, bodenhoehe(aufzugEbene), 14.8f), 0.0f);
        else audio->stop(tonAlarm, 1.5f);
    }
}

void Klinik::spielerSchritt(const Eingabe& e, float dt) {
    PlayerInput in = e.spieler;
    in.jump = false;
    if (versteck >= 0 || autoZeit >= 0.0f) { in.move = Vec2(0, 0); in.sprint = false; in.crouch = false; }
    if (versteck >= 0) {
        Vec3 fest = spieler.position();
        float yaw = spieler.yawAngle(), pitch = spieler.pitchAngle();
        const DingPlan& d = haus.plan.dinge[(size_t)versteck];
        float mitte = std::atan2(std::sin(d.dreh), -std::cos(d.dreh));
        yaw += in.look.x * spieler.sensitivity_() * 0.5f;
        pitch -= in.look.y * spieler.sensitivity_() * 0.5f;
        yaw = mitte + clampf(wrapAngle(yaw - mitte), -0.5f, 0.5f);
        spieler.setOrientation(wrapAngle(yaw), clampf(pitch, -0.35f, 0.35f));
        spieler.setPosition(fest);
        return;
    }
    int raum = raumJetzt;
    FootstepSurface f = FootstepSurface::Concrete;
    if (raum >= 0) {
        const std::string& b = haus.plan.raeume[(size_t)raum].boden;
        f = b == "LINO" || b == "HOLZ" ? FootstepSurface::Linoleum : b == "METALL" ? FootstepSurface::Metal : b == "BETON" ? FootstepSurface::Concrete : FootstepSurface::Tile;
    }
    spieler.setSurface(f);
    spieler.update(in, haus.welt, dt);
    FootstepEvent s;
    if (spieler.consumeFootstep(s)) {
        int id = f == FootstepSurface::Linoleum ? SFX_STEP_LINO : f == FootstepSurface::Metal ? SFX_STEP_METAL : f == FootstepSurface::Concrete ? SFX_STEP_CONCRETE : SFX_STEP_TILE;
        audio->play2D(id, 0.16f + s.loudness * 0.5f, 0.94f + rng.nextFloat() * 0.12f);
        geraeusch(s.position, spieler.isCrouching() ? 1.4f : spieler.isSprinting() ? 15.0f : 5.5f);
        if (jagd.w.da && !stand.telefon) echos.push_back({ 0.95f, s.loudness });
    }
}

void Klinik::schritt(const Eingabe& e, float dt) {
    stand.zeit += dt;
    raumJetzt = haus.raumBei(spieler.position());
    int eb = ebeneBei(spieler.position().y);
    if (eb != ebeneJetzt && fahrt < 0.0f) ebenenWechsel(eb);
    if (raumJetzt >= 0) {
        const Raum& r = haus.plan.raeume[(size_t)raumJetzt];
        if (r.titel != raumTitel) { raumTitel = r.titel; titelZeit = 3.0f; }
        if (r.name == "gang" && !(stand.besucht & (1 << eb)) && spieler.isGrounded()) {
            stand.besucht |= 1 << eb;
            sichern(spieler.position(), spieler.yawAngle());
            if (eb == EBENE_STATION) sagen("Station. Hier ist seit neunzehn Jahren niemand mehr gewesen. Trotzdem riecht es nach Desinfektionsmittel.", 5.0f);
            if (eb == EBENE_CHIRURGIE) sagen("Deine Schritte kommen zurück. Zu spät, und nicht aus deiner Richtung.", 5.0f);
            if (eb == EBENE_ERD) sagen("Die Eingangstür ist von außen verkettet.", 4.0f);
            if (eb == EBENE_KELLER) sagen("Es ist wärmer hier unten. Als würde jemand heizen.", 4.0f);
        }
    }
    haus.aktualisieren(dt, zeit);
    spielerSchritt(e, dt);
    aufzugSchritt(e, dt);

    if (e.lampe && stand.lampe) { lampe.toggle(); audio->play2D(SFX_CLICK, 0.5f, lampe.isOn() ? 1.2f : 0.9f); }
    if (e.batterie && stand.lampe) {
        if (lampe.swapBattery()) { lampe.setOn(true); audio->play2D(SFX_PICKUP, 0.6f, 1.3f); meldung("Neue Batterien eingelegt"); }
        else meldung("Keine Batterien mehr");
    }
    if (e.hinweis) { hinweisZeit = 6.0f; auftragZeit = 6.0f; }
    griff = fahrt >= 0.0f || autoZeit >= 0.0f ? Greifbar() : suchen();
    if (e.benutzen && griff.art != Greifbar::NICHTS) benutzen(griff);
    if (lage != Lage::Spiel) return;

    lampe.update(spieler.eyePosition(), spieler.forward(), spieler.right(), dt, zeit, spieler.speed());
    if (lampe.isOn()) {
        lampe.addBattery(dt * (wahl.schwer == 0 ? 0.0044f : 0.0036f));
        if (lampe.batteryLevel() < 0.08f) lampe.setBattery(0.08f);
    }

    jaegerinSchritt(dt);
    if (lage != Lage::Spiel) return;
    jagd.w.aktualisieren(dt);
    verbundeneSchritt(dt);
    for (Wesen& w : statisten) w.aktualisieren(dt);
    schreckPruefen();
    schreckSchritt(dt);

    for (auto& p : echos) p.first -= dt;
    while (!echos.empty() && echos.front().first <= 0.0f) {
        if (jagd.w.da) klang(SFX_STEP_TILE, jagd.w.ort, echos.front().second * 0.9f, 0.72f);
        echos.pop_front();
    }

    std::string a = auftrag();
    if (a != auftragText) { auftragText = a; auftragZeit = 8.0f; if (stand.zeit > 1.0f) audio->play2D(SFX_CLICK, 0.25f, 0.7f); }

    if (stand.strom && !stand.telefon) {
        klingel -= dt;
        const Marke* m = haus.plan.marke("band", "telefon");
        if (klingel <= 0.0f && m) {
            klingel = 4.2f;
            PlayParams p;
            p.position = m->ort;
            p.volume = 1.0f;
            p.minDistance = 3.0f;
            p.maxDistance = 45.0f;
            p.reverbSend = 0.6f;
            audio->play(SFX_PHONE_RING, p);
        }
        if (!audio->isPlaying(tonGenerator)) {
            PlayParams p;
            p.position = Vec3(32.4f, bodenhoehe(EBENE_KELLER) + 1.0f, 4.7f);
            p.looping = true;
            p.volume = 0.6f;
            p.maxDistance = 24.0f;
            tonGenerator = audio->play(SFX_GENERATOR, p);
        }
    }

    if (autoZeit >= 0.0f) {
        autoZeit += dt;
        spieler.addShake(0.02f, 0.1f);
        if (autoZeit > 1.8f) {
            autoZeit = -1.0f;
            if (startVersuch >= 3) {
                audio->play2D(SFX_CAR_RUN, 0.9f, 1.0f);
                lage = Lage::Schluss;
                lageZeit = 0.0f;
                gesichert.gueltig = false;
                return;
            }
            meldung(startVersuch == 1 ? "Komm schon ..." : "Noch einmal!");
        }
    }

    tropfen -= dt;
    if (tropfen <= 0.0f) {
        tropfen = rng.range(5.0f, 15.0f);
        static const int FERN[] = { SFX_DRIP, SFX_DRIP, SFX_PIPE_KNOCK, SFX_DISTANT_DOOR, SFX_VOICE_FAR, SFX_METAL_DRAG, SFX_DISTANT_STEPS, SFX_BED_ROLL, SFX_LAUGH };
        int n = ebeneJetzt == EBENE_PARK ? 1 : rng.rangeInt(0, 9);
        float w = rng.range(0.0f, TAU), l = rng.range(9.0f, 18.0f);
        klang(FERN[n], spieler.eyePosition() + Vec3(std::cos(w) * l, rng.range(-2.0f, 2.5f), std::sin(w) * l), n == 8 ? 0.35f : 0.6f, rng.range(0.85f, 1.1f));
    }
}

void Klinik::tick(float dt) {
    zeit += dt;
    lageZeit += dt;
    dt = std::min(dt, 0.05f);
    Input& in = fenster->input();
    schock = std::max(0.0f, schock - dt * 0.9f);
    weiss = std::max(0.0f, weiss - dt * 3.2f);
    lampeTot = std::max(0.0f, lampeTot - dt);
    titelZeit = std::max(0.0f, titelZeit - dt);
    meldungZeit = std::max(0.0f, meldungZeit - dt);
    eigenLaut = expDamp(eigenLaut, 0.0f, 1.8f, dt);
    if (lage == Lage::Spiel) {
        auftragZeit = std::max(0.0f, auftragZeit - dt);
        hinweisZeit = std::max(0.0f, hinweisZeit - dt);
        if (!rede.empty()) {
            redeZeit += dt;
            if (redeZeit > rede.front().second) { rede.pop_front(); redeZeit = 0.0f; }
        }
    }

    if (lage != Lage::Start) {
        blitzPause -= dt;
        if (blitzPause <= 0.0f) { blitzPause = rng.range(16.0f, 38.0f); blitz = 1.0f; donner = rng.range(0.5f, 1.8f); }
        if (donner > 0.0f) { donner -= dt; if (donner <= 0.0f) audio->play2D(SFX_THUNDER, ebeneJetzt == EBENE_PARK ? 0.6f : 0.25f, rng.range(0.85f, 1.05f)); }
        blitz = std::max(0.0f, blitz - dt * 2.4f);
    }

    switch (lage) {
    case Lage::Start:
        startLicht(dt);
        menueSchritt(dt);
        break;
    case Lage::Vorspann:
        blende = 1.0f;
        if (in.keyPressed(KEY_ESCAPE) || in.keyPressed(KEY_ENTER) || in.keyPressed(KEY_SPACE)) lageZeit = 100.0f;
        if (lageZeit > 17.0f) {
            lage = Lage::Spiel;
            lageZeit = 0.0f;
            blende = 1.0f;
        }
        break;
    case Lage::Spiel: {
        blende = moveTowards(blende, 0.0f, dt * 0.9f);
        if (stillstand) { haus.aktualisieren(dt, zeit); break; }
        if (in.keyPressed(KEY_ESCAPE) || (!fenster->focused() && !probe)) {
            lage = Lage::Pause;
            menueWahl = 0;
            inEinstellungen = false;
            if (!probe) fenster->setCursorLocked(false);
            break;
        }
        if (!probe && !fenster->cursorLocked()) fenster->setCursorLocked(true);
        Eingabe e;
        e.spieler.move.y = (in.key(KEY_W) || in.key(KEY_UP) ? 1.0f : 0.0f) - (in.key(KEY_S) || in.key(KEY_DOWN) ? 1.0f : 0.0f);
        e.spieler.move.x = (in.key(KEY_D) || in.key(KEY_RIGHT) ? 1.0f : 0.0f) - (in.key(KEY_A) || in.key(KEY_LEFT) ? 1.0f : 0.0f);
        e.spieler.look = in.mouseDelta();
        e.spieler.sprint = in.key(KEY_SHIFT);
        e.spieler.crouch = in.key(KEY_CONTROL) || in.key(KEY_C);
        e.benutzen = in.keyPressed(KEY_E) || in.mousePressed(MOUSE_LEFT);
        e.lampe = in.keyPressed(KEY_F);
        e.batterie = in.keyPressed(KEY_R);
        e.hinweis = in.keyPressed(KEY_H) || in.keyPressed(KEY_TAB);
        for (int i = 0; i < EBENEN; i++) if (in.keyPressed(KEY_1 + i)) e.etage = i;
        schritt(e, dt);
        break;
    }
    case Lage::Lesen:
        if (lageZeit > 0.3f && (in.keyPressed(KEY_E) || in.keyPressed(KEY_ESCAPE) || in.keyPressed(KEY_SPACE) || in.mousePressed(MOUSE_LEFT))) {
            lage = Lage::Spiel;
            audio->play2D(SFX_PAPER, 0.4f, 1.1f);
        }
        break;
    case Lage::Pause:
        menueSchritt(dt);
        break;
    case Lage::Tod: {
        jagd.w.aktualisieren(dt);
        if (lageZeit < 1.5f) {
            Vec3 p = spieler.position() + spieler.flatForward() * (0.95f - 0.25f * smoothstepf(0.0f, 0.7f, lageZeit));
            jagd.w.ort = Vec3(p.x, spieler.position().y, p.z);
            jagd.w.hinschauen(spieler.position());
            spieler.setMovementLock(false);
            spieler.forceLookAt(jagd.w.kopf() - Vec3(0, 0.05f, 0), dt * 9.0f);
            spieler.setMovementLock(true);
            spieler.addShake(0.16f, 0.2f);
            PlayerInput leer;
            spieler.update(leer, haus.welt, dt);
            lampe.setOn(true);
            lampe.update(spieler.eyePosition(), spieler.forward(), spieler.right(), dt, zeit, 0.0f);
        }
        blende = lageZeit < 1.35f ? 0.0f : 1.0f;
        if (lageZeit > 4.2f) {
            Stand s = gesichert;
            aufbauen(s);
            jagd.ruhe = 22.0f;
            lage = Lage::Spiel;
            lageZeit = 0.0f;
        }
        break;
    }
    case Lage::Schluss:
        blende = moveTowards(blende, 1.0f, dt * 0.45f);
        if (lageZeit > 27.0f || (lageZeit > 3.0f && in.keyPressed(KEY_ESCAPE))) {
            schliessen();
            oeffnen();
        }
        break;
    }
    lichtSetzen(dt);
}

void Klinik::lichtSetzen(float dt) {
    if (lage == Lage::Start) {
        audio->setListener(kamera.position, kamera.forward, Vec3(0, 1, 0), Vec3(0));
        return;
    }
    audio->setListener(spieler.eyePosition(), spieler.forward(), Vec3(0, 1, 0), spieler.velocityVec());
    float nah = jagd.w.da ? clampf(1.0f - (distance(jagd.w.ort, spieler.position()) - 2.0f) / 11.0f, 0.0f, 1.0f) : 0.0f;
    if (jagd.art == SUCHE_JAGT) nah = std::max(nah, 0.75f);
    angst = expDamp(angst, std::max(nah, schock * 0.8f), 1.6f, dt);
    audio->setHeartbeatRate(angst > 0.12f ? 62.0f + angst * 70.0f : 0.0f);
    audio->setTension(angst * 0.8f);
    bool deck = ebeneJetzt == EBENE_PARK;
    audio->setVolume(tonWind, deck ? 0.34f : 0.07f);
    audio->setVolume(tonRegen, deck ? 0.22f : 0.03f);
    audio->setVolume(tonBrumm, 0.26f + angst * 0.3f);
    audio->setReverb(ebeneJetzt == EBENE_KELLER || deck ? 0.88f : 0.80f, 0.30f, ebeneJetzt == EBENE_KELLER ? 0.38f : 0.28f);
}

void Klinik::startLicht(float dt) {
    blitzPause -= dt;
    if (blitzPause <= 0.0f) {
        blitzPause = rng.range(7.0f, 15.0f);
        blitz = 1.0f;
        donner = rng.range(0.4f, 1.3f);
        if (menueWesen.da) menueWesen.da = false;
        else {
            bool oben = rng.chance(0.5f);
            menueWesen.setzen(haus, "nachtschwester", oben ? Vec3(rng.range(9.0f, 34.0f), 12.0f, 23.4f) : Vec3(rng.range(9.0f, 15.0f), 0.0f, 31.0f), PI, HALTUNG_STEHEN);
        }
    }
    if (donner > 0.0f) { donner -= dt; if (donner <= 0.0f) audio->play2D(SFX_THUNDER, 0.7f, rng.range(0.85f, 1.05f)); }
    blitz = std::max(0.0f, blitz - dt * 1.9f);
    menueWesen.aktualisieren(dt);
    float welle = std::fmod(zeit, 34.0f);
    for (Fensterplatz& f : haus.fenster) {
        float h = hash11(f.saat * 2.31f);
        float z = h < 0.20f ? 0.85f : h < 0.30f ? (hash11(std::floor(zeit * 0.23f + f.saat) + f.saat) > 0.5f ? 0.7f : 0.0f) : 0.0f;
        if (h < 0.05f) z *= std::sin(zeit * 13.0f + f.saat) + std::sin(zeit * 31.0f) > 0.7f ? 0.1f : 1.0f;
        if (welle > 26.0f && f.lage.origin().x < (welle - 26.0f) * 9.0f) z = 0.0f;
        f.licht = expDamp(f.licht, z, 14.0f, dt);
    }
}

void Klinik::szene(bool innen) {
    SkyParams& s = renderer->sky();
    AtmosphereParams& a = renderer->atmosphere();
    PostParams& p = renderer->post();
    p = PostParams();
    a = AtmosphereParams();
    float hell = lerpf(0.55f, 1.75f, wahl.hell);
    float b = blitz * (0.6f + 0.4f * std::sin(zeit * 47.0f));
    b = std::max(0.0f, b);
    s = SkyParams();
    s.enabled = true;
    s.sunDirection = normalize(Vec3(-0.45f, -0.55f, -0.70f));
    s.sunColor = lerp(Vec3(0.42f, 0.55f, 0.85f), Vec3(0.75f, 0.85f, 1.0f), b);
    s.zenith = lerp(Vec3(0.010f, 0.016f, 0.034f), Vec3(0.20f, 0.24f, 0.38f), b * 0.8f);
    s.horizon = lerp(Vec3(0.040f, 0.050f, 0.075f), Vec3(0.42f, 0.48f, 0.66f), b * 0.8f);
    s.ground = Vec3(0.008f, 0.010f, 0.012f);
    s.sunDisc = 0.0f;
    s.starAmount = 0.35f;
    s.cloudAmount = 0.10f + b * 0.35f;
    s.aerialHeight = 0.02f;
    if (innen) {
        bool deck = ebeneJetzt == EBENE_PARK;
        s.sunIntensity = 0.0f;
        s.aerialDensity = deck ? 0.004f : 0.0f;
        a.ambientTop = Vec3(0.21f, 0.235f, 0.275f) * (hell * (deck ? 1.9f : 1.0f)) + Vec3(0.20f, 0.23f, 0.30f) * (b * (deck ? 0.7f : 0.0f));
        a.ambientBottom = Vec3(0.085f, 0.095f, 0.112f) * (hell * (deck ? 2.2f : 1.0f));
        a.fogColor = Vec3(0.040f, 0.048f, 0.058f);
        a.fogDensity = deck ? 0.014f : 0.018f;
        a.dust = 0.30f;
        a.decay = 0.75f;
        a.globalWetness = deck ? 0.35f : ebeneJetzt == EBENE_KELLER ? 0.30f : 0.05f;
        p.exposure = 2.15f * lerpf(0.75f, 1.35f, wahl.hell);
        p.saturation = 0.88f;
        p.vignette = 0.60f + angst * 0.35f;
        p.grain = 0.030f + angst * 0.03f;
        p.chromatic = 0.0008f + schock * 0.006f;
        p.distortion = schock * 0.5f;
        p.pulse = angst * 0.6f;
        p.flashWhite = weiss;
        p.sanity = 1.0f - angst * 0.4f;
    } else {
        s.sunIntensity = 3.6f + b * 6.0f;
        s.aerialDensity = 0.0042f;
        a.ambientTop = Vec3(0.20f, 0.25f, 0.36f) * hell;
        a.ambientBottom = Vec3(0.10f, 0.11f, 0.14f) * hell;
        a.fogColor = Vec3(0.045f, 0.055f, 0.078f);
        a.fogDensity = 0.006f;
        a.fogHeightFalloff = 0.16f;
        a.fogBase = 0.0f;
        a.dust = 0.10f;
        a.decay = 0.85f;
        a.globalWetness = 0.65f;
        p.exposure = 2.9f * lerpf(0.75f, 1.35f, wahl.hell);
        p.saturation = 0.95f;
        p.vignette = 0.50f;
        p.grain = 0.022f;
        p.bloomStrength = 0.075f;
    }
}

void Klinik::vorschau(float dt, float z) {
    zeit = z;
    startLicht(std::min(dt, 0.05f));
    float a = std::sin(z * 0.045f);
    Vec3 blick(11.0f + a * 1.5f, 8.8f, 14.0f);
    kamera.position = Vec3(10.0f + a * 12.0f, 7.5f + std::sin(z * 0.07f) * 1.8f, 77.0f - std::cos(z * 0.045f) * 5.0f);
    kamera.forward = normalize(blick - kamera.position);
    kamera.fovY = 0.86f;
    kamera.nearPlane = 0.1f;
    kamera.farPlane = 420.0f;
    kamera.update(fenster->aspect());
    szene(false);
    renderer->beginFrame(kamera, z, dt);
    Umgebung u;
    haus.zeichnenAussen(*renderer, z, u, true);
    if (menueWesen.da) menueWesen.zeichnen(haus, *renderer);
    renderer->render();
}

void Klinik::renderFrame() {
    if (lage == Lage::Start) {
        vorschau(1.0f / 60.0f * 0.0f, zeit);
        return;
    }
    if (lage == Lage::Vorspann || (lage == Lage::Tod && lageZeit > 1.4f) || (lage == Lage::Schluss && blende > 0.995f)) {
        glBindFramebuffer(GL_FRAMEBUFFER, 0);
        glViewport(0, 0, fenster->width(), fenster->height());
        glClearColor(0, 0, 0, 1);
        glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
        return;
    }
    kamera = spieler.buildCamera(fenster->aspect());
    szene(true);
    renderer->beginFrame(kamera, zeit, 1.0f / 60.0f);
    if (stand.lampe && lampeTot <= 0.0f && lampe.isOn()) {
        RenderLight l = lampe.buildLight();
        l.intensity *= 5.2f;
        float nah = 12.0f;
        Vec3 auge = spieler.eyePosition();
        RayHit h = haus.welt.raycast(auge, spieler.forward(), 6.0f, COL_TRIGGER | COL_CHARACTER);
        if (h.hit) nah = std::max(1.3f, h.distance + 0.5f);
        auto messen = [&](const Wesen& w) {
            if (!w.da) return;
            Vec3 d = w.kopf() - auge;
            float e = length(d);
            if (e < 5.0f && dot(d, spieler.forward()) > e * 0.55f) nah = std::min(nah, e);
        };
        messen(jagd.w);
        for (const Verbundener& v : starre) messen(v.w);
        for (const Wesen& w : statisten) messen(w);
        for (const Wesen& w : schreck.wesen) messen(w);
        lampeNah = nah < lampeNah && nah < 3.0f ? nah : expDamp(lampeNah, nah, 14.0f, 1.0f / 60.0f);
        l.intensity *= clampf(std::pow(lampeNah / 4.2f, 1.55f), 0.055f, 1.0f);
        l.range *= 1.5f;
        l.innerAngle = 0.34f;
        l.outerAngle = 0.74f;
        l.volumetric = 0.16f;
        renderer->submitLight(l);
        RenderLight s;
        s.position = spieler.eyePosition() + spieler.forward() * 0.6f;
        s.color = l.color;
        s.intensity = l.intensity * 0.035f;
        s.range = 6.0f;
        s.volumetric = 0.0f;
        renderer->submitLight(s);
    }
    if (schreck.art >= 0 && !schreck.wesen.empty() && weiss > 0.02f) {
        RenderLight l;
        l.position = spieler.eyePosition() + Vec3(0, 0.25f, 0);
        l.color = Vec3(1.0f, 0.90f, 0.82f);
        l.intensity = 0.5f;
        l.range = 5.0f;
        l.volumetric = 0.0f;
        renderer->submitLight(l);
    }
    if (lage == Lage::Tod) {
        RenderLight l;
        l.position = spieler.eyePosition() + Vec3(0, -0.35f, 0);
        l.color = Vec3(1.0f, 0.42f, 0.32f);
        l.intensity = 0.7f;
        l.range = 4.0f;
        l.volumetric = 0.0f;
        renderer->submitLight(l);
    }
    haus.zeichnenInnen(*renderer, kamera, spieler.eyePosition(), zeit, umwelt);
    bool aussen = ebeneJetzt == EBENE_PARK;
    if (raumJetzt >= 0)
        for (const Loch& l : haus.plan.raeume[(size_t)raumJetzt].loecher) if (!l.tuer) aussen = true;
    if (aussen) haus.zeichnenAussen(*renderer, zeit, umwelt, false);

    float y0 = spieler.position().y;
    for (const Marke& m : haus.plan.marken) {
        if (m.ebene != ebeneJetzt || distance(m.ort, spieler.position()) > 16.0f) continue;
        bool da = false;
        std::string n;
        if (m.art == "ding") {
            da = true;
            n = modellFuer(m.name);
            if (m.name == "taschenlampe") da = !stand.lampe;
            else if (m.name == "karte") da = !stand.karte;
            else if (m.name == "sicherung") da = !(stand.sicherungen & (1 << (m.wert - 1)));
            else if (m.name == "kellerschluessel") da = !stand.schluessel;
            else if (m.name == "batterie") da = !(stand.batterien & 1);
            else if (m.name == "batterie2") da = !(stand.batterien & 2);
            else if (m.name == "batterie3") da = !(stand.batterien & 4);
        } else if (m.art == "zettel") { da = true; n = "zettel"; }
        else if (m.art == "band") { da = true; n = "telefon"; }
        else if (m.art == "hebel") { da = true; n = "hebel"; }
        if (!da || !haus.sichtbar(haus.raumBei(m.ort))) continue;
        Mat4 t = Mat4::translate(m.ort) * Mat4::rotateY(m.dreh);
        if (n == "hebel") t = t * Mat4::rotateX(stand.strom ? 0.7f : -0.5f);
        if (n == "taschenlampe") t = t * Mat4::translate(Vec3(0, 0.035f, 0)) * Mat4::rotateY(0.7f);
        haus.zeichne(*renderer, haus.modell(n), t);
    }
    if (stand.eingesetzt) {
        const Marke* m = haus.plan.marke("kasten", "sicherungskasten");
        for (int i = 0; m && i < 3; i++)
            if (ebeneJetzt == EBENE_KELLER)
                haus.zeichne(*renderer, haus.modell("sicherung"), Mat4::translate(m->ort + Vec3(-0.28f + 0.27f * i, 1.42f, -0.08f)) * Mat4::rotateZ(HALF_PI), false);
    }

    if (jagd.w.da) jagd.w.zeichnen(haus, *renderer);
    for (const Verbundener& v : starre) if (v.w.da && haus.sichtbar(haus.raumBei(v.w.ort))) v.w.zeichnen(haus, *renderer);
    for (const Wesen& w : statisten) if (w.da && haus.sichtbar(haus.raumBei(w.ort + Vec3(0, 0.3f, 0)))) w.zeichnen(haus, *renderer);
    for (const Wesen& w : schreck.wesen) w.zeichnen(haus, *renderer);
    if (schreck.art == ROLLT) {
        Vec3 d = spieler.position() - schreck.ort;
        Mat4 t = Mat4::translate(Vec3(schreck.ort.x, bodenhoehe(ebeneJetzt), schreck.ort.z)) * Mat4::rotateY(std::atan2(d.x, d.z));
        haus.zeichne(*renderer, haus.modell("rollstuhl"), t);
        haus.zeichne(*renderer, haus.modell("puppe"), t * Mat4::translate(Vec3(0, 0.52f, -0.06f)));
    }
    if (stand.lampe && lage != Lage::Tod && versteck < 0 && autoZeit < 0.0f) {
        Vec3 f = kamera.forward, r = spieler.right(), o = cross(r, f);
        float w = std::sin(zeit * 1.6f) * 0.004f + spieler.speed() * std::sin(zeit * 7.6f) * 0.004f;
        Vec3 p = kamera.position + f * 0.40f + r * 0.23f - o * (0.22f + w);
        Vec3 zf = normalize(f + r * -0.10f + o * 0.04f);
        Vec3 xf = normalize(cross(o, zf)), yf = cross(zf, xf);
        haus.zeichne(*renderer, haus.modell("taschenlampe"), Mat4::fromBasis(xf, yf, zf, p), false, Vec4(0.10f, 0.10f, 0.11f, 1));
    }
    if (versteck >= 0) {
        Vec3 f = spieler.flatForward(), r = spieler.right();
        const DingPlan& d = haus.plan.dinge[(size_t)versteck];
        (void)d;
        for (int i = 0; i < 9; i++) {
            Vec3 p = kamera.position + f * 0.30f + Vec3(0, -0.30f + i * 0.075f, 0);
            Mat4 m = Mat4::fromBasis(r, Vec3(0, 1, 0), -f, p) * Mat4::scale(Vec3(0.40f, 0.26f, 0.02f));
            haus.zeichne(*renderer, haus.modell("radstopp"), m, false, Vec4(0.12f, 0.16f, 0.15f, 1));
        }
    }
    (void)y0;
    renderer->render();
}

void Klinik::stelle(const std::string& s) {
    neuesSpiel();
    std::istringstream f(s);
    std::string k;
    float x = 14, y = 12, z = 16.8f, b = 0, n = 0;
    f >> x >> y >> z >> b >> n;
    lage = Lage::Spiel;
    stillstand = true;
    stand.lampe = true;
    std::vector<std::string> rest;
    while (f >> k) rest.push_back(k);
    for (const std::string& w : rest) {
        if (w == "strom") { stand.strom = true; umwelt.strom = true; }
        if (w == "alarm") { umwelt.alarm = true; umwelt.strom = true; }
        if (w == "ohne") stand.lampe = false;
        if (w == "karte") stand.karte = true;
        if (w == "telefon") { stand.telefon = true; stand.karte = true; }
    }
    spieler.reset(Vec3(x, y, z), b * DEG2RAD);
    spieler.setOrientation(b * DEG2RAD, n * DEG2RAD);
    ebeneJetzt = -1;
    ebenenWechsel(ebeneBei(y));
    raumJetzt = haus.raumBei(spieler.position());
    lampe.setOn(stand.lampe);
    for (int i = 0; i < 90; i++) lampe.update(spieler.eyePosition(), spieler.forward(), spieler.right(), 1.0f / 60.0f, i / 60.0f, 0.0f);
    for (const std::string& w : rest) {
        if (w == "tueren") for (size_t i = 0; i < haus.tueren.size(); i++) if (haus.plan.tueren[i].ebene == ebeneJetzt && haus.plan.tueren[i].art != "eingang") { haus.tuerBewegen((int)i, true, spieler.position() + Vec3(0, 0, 0)); haus.tueren[i].auf = 1.0f; }
        if (w == "schwester" || w == "verbunden" || w == "chirurg" || w == "jagt" || w == "gesicht" || w == "horcht") {
            std::string art = w == "verbunden" || w == "chirurg" ? w : "nachtschwester";
            Vec3 p = vorSpieler(w == "gesicht" ? 0.85f : 3.2f);
            jagd.w.setzen(haus, art, p, 0.0f, w == "jagt" ? HALTUNG_RENNEN : w == "gesicht" ? HALTUNG_GREIFEN : w == "horcht" ? HALTUNG_HORCHEN : HALTUNG_STEHEN);
            jagd.w.hinschauen(spieler.position());
        }
        if (w.rfind("schreck", 0) == 0) { stillstand = false; schreckRuhe = 0.0f; schreckStarten(std::atoi(w.c_str() + 7)); }
    }
    blende = 0.0f;
    auftragText = auftrag();
    auftragZeit = 8.0f;
    for (const std::string& w : rest) {
        if (w == "pause" || w == "einstellungen") { lage = Lage::Pause; inEinstellungen = w == "einstellungen"; }
        if (w.rfind("zettel", 0) == 0) { lage = Lage::Lesen; lageZeit = 0.0f; lesend = clampi(std::atoi(w.c_str() + 6), 0, 4); }
        if (w == "greifen") griff = suchen();
        if (w == "tod") { stillstand = false; fangen("nachtschwester"); }
        if (w == "ende") { lage = Lage::Schluss; lageZeit = 19.5f; blende = 1.0f; gutesEnde = true; }
        if (w == "wegweiser") { hinweisZeit = 5.0f; }
    }
}

}
