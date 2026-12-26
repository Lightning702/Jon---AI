#include <algorithm>
#include <cstdio>

#include "Spiel.hpp"

namespace blockwelt {

using namespace fw;

namespace {

const Farbe HELL(0.97f, 0.96f, 0.93f, 1.0f);
const Farbe LEISE(0.78f, 0.79f, 0.82f, 1.0f);
const Farbe GRUND(0.05f, 0.06f, 0.09f, 0.72f);

Vec3 linear(Vec3 f) { return Vec3(std::pow(f.x, 2.2f), std::pow(f.y, 2.2f), std::pow(f.z, 2.2f)); }

void figurZeichnen(Lichtmaler& maler, const Modelle& modelle, const std::string& name, Vec3 ort, float gierung, float neigung, float takt) {
    float schwung = std::sin(takt);
    Mat4 grund = verschiebung(ort + Vec3(0.0f, -std::fabs(schwung) * 0.03f, 0.0f)) * drehungY(gierung + PI) * skalierung(Vec3(1.02f, 1.02f, 1.02f));
    auto teil = [&](int nummer, const Mat4& m) {
        const Modellteil* t = modelle.teil(name + "." + std::to_string(nummer));
        if (!t) return;
        maler.modell(m);
        maler.zeichnen(t->netz);
    };
    Mat4 becken = grund * verschiebung(Vec3(0.0f, 0.96f, 0.0f));
    Mat4 bauch = becken * verschiebung(Vec3(0.0f, 0.115f, 0.0f));
    Mat4 brust = bauch * verschiebung(Vec3(0.0f, 0.165f, 0.0f)) * drehungY(schwung * 0.1f);
    Mat4 hals = brust * verschiebung(Vec3(0.0f, 0.175f, 0.006f));
    Mat4 kopf = hals * verschiebung(Vec3(0.0f, 0.085f, 0.0f)) * drehungX(neigung * 0.7f);
    teil(0, becken);
    teil(1, bauch);
    teil(2, brust);
    teil(3, hals);
    teil(4, kopf);
    for (int s = 0; s < 2; ++s) {
        float sx = s == 0 ? -1.0f : 1.0f;
        float a = schwung * sx;
        Mat4 oberarm = brust * verschiebung(Vec3(sx * 0.175f, 0.145f, 0.0f)) * drehungZ(sx * 0.14f) * drehungX(a * 0.6f);
        Mat4 unterarm = oberarm * verschiebung(Vec3(0.0f, -0.27f, 0.0f)) * drehungX(0.16f + std::fabs(a) * 0.4f);
        teil(6 + s * 3, oberarm);
        teil(7 + s * 3, unterarm);
        teil(8 + s * 3, unterarm * verschiebung(Vec3(0.0f, -0.25f, 0.0f)));
        float knie = std::max(0.0f, a) * 0.7f + 0.05f;
        Mat4 schenkel = becken * verschiebung(Vec3(sx * 0.082f, -0.055f, 0.0f)) * drehungX(-a * 0.6f);
        Mat4 wade = schenkel * verschiebung(Vec3(0.0f, -0.4f, 0.0f)) * drehungX(-knie);
        teil(12 + s * 3, schenkel);
        teil(13 + s * 3, wade);
        teil(14 + s * 3, wade * verschiebung(Vec3(0.0f, -0.395f, 0.0f)) * drehungX(knie * 0.5f));
    }
}

}

void Spiel::weltZeichnen(float weite) {
    Vec3 auge = spieler.auge();
    welt.zeichnen(maler, auge, weite);
    maler.stoff(Stoff::Modell);
    jon.zeichnen(maler, zeit);
    tiere.zeichnen(maler, modelle, zeit);
    freundeZeichnen();
    const Bauplan& plan = welt.plan();
    const Modellteil* kristall = modelle.teil("kronensplitter");
    if (kristall && !gastwelt) {
        maler.leuchten(1.1f);
        for (int i = 0; i < SCHREINE; ++i) {
            bool frei = !reise.hat(i);
            if (!frei && !reise.steht(i)) continue;
            Vec3 ort = frei ? plan.schreine[static_cast<size_t>(i)].kristall : sockelOrt(plan, i) + Vec3(0.5f, 1.75f, 0.5f);
            ort.y += std::sin(zeit * 1.6f + static_cast<float>(i)) * 0.1f - 0.1f;
            float m = frei ? 1.7f : 1.35f;
            bool zu = frei && !reise.offen(i, plan, welt);
            maler.toenung(schreinart(i).farbe * (zu ? 0.35f : 1.5f));
            maler.modell(verschiebung(ort) * drehungY(zeit * (zu ? 0.2f : 1.1f)) * skalierung(Vec3(m, m, m)));
            maler.zeichnen(kristall->netz);
        }
        maler.leuchten(0.0f);
        maler.toenung(Vec3(1.0f, 1.0f, 1.0f));
    }
    if (perle.fliegt) {
        maler.leuchten(1.2f);
        maler.modell(verschiebung(perle.ort));
        maler.zeichnen(kugel);
        maler.leuchten(0.0f);
    }
    maler.modell(einheit());
}

void Spiel::freundeZeichnen() {
    if (!koop.aktiv()) return;
    int nummer = 0;
    for (const KoopFreund& freund : koop.mitspieler()) {
        ++nummer;
        if (!freund.anwesend) continue;
        figurZeichnen(maler, modelle, nummer % 2 ? "schmied" : "magd", freund.zeigeOrt, freund.zeigeGierung, freund.zeigeNeigung, freund.schrittTakt);
    }
    maler.modell(einheit());
}

void Spiel::leuchtendes(const Umgebung& umgebung) {
    Umgebung weit = umgebung;
    weit.sichtweite = 100000.0f;
    maler.weltBeginnen(weit);
    for (const Kruemel& k : kruemel) {
        float r = k.rest / k.dauer;
        maler.toenung(k.farbe);
        maler.leuchten(k.gluehen);
        float m = k.mass * (0.35f + 0.65f * r);
        maler.modell(verschiebung(k.ort) * drehungY(k.rest * 5.0f) * drehungX(k.rest * 4.0f) * skalierung(Vec3(m, m, m)));
        maler.zeichnen(splitter);
    }
    const Bauplan& plan = welt.plan();
    glEnable(GL_BLEND);
    glBlendFunc(GL_SRC_ALPHA, GL_ONE);
    glDepthMask(GL_FALSE);
    glDisable(GL_CULL_FACE);
    maler.leuchten(1.5f);
    auto saeule = [&](Vec3 fuss, Vec3 farbe, float dick, float kraft) {
        maler.toenung(linear(farbe));
        for (int k = 0; k < 3; ++k) {
            float d = dick * (0.35f + 0.5f * static_cast<float>(k)) * (1.0f + 0.06f * std::sin(zeit * 2.3f + static_cast<float>(k)));
            maler.deckkraft(kraft * (0.3f - 0.08f * static_cast<float>(k)));
            maler.modell(verschiebung(fuss) * skalierung(Vec3(d, 150.0f, d)));
            maler.zeichnen(strahl);
        }
    };
    if (!gastwelt) {
        int naechster = reise.naechster(plan, spieler.fuesse());
        for (int i = 0; i < SCHREINE; ++i) {
            if (reise.hat(i)) continue;
            Vec3 ort = plan.schreine[static_cast<size_t>(i)].kristall;
            ort.y = std::min(ort.y, static_cast<float>(plan.schreine[static_cast<size_t>(i)].y) + 1.0f);
            float dx = ort.x - spieler.auge().x;
            float dz = ort.z - spieler.auge().z;
            float weg = std::sqrt(dx * dx + dz * dz);
            saeule(ort, schreinart(i).farbe, 0.35f + weg * 0.004f, (i == naechster ? 1.0f : 0.35f) * klemme(weg / 14.0f, 0.12f, 1.0f));
        }
        Vec3 feuer(static_cast<float>(plan.feuerX) + 0.5f, static_cast<float>(plan.feuerY) + 4.6f, static_cast<float>(plan.feuerZ) + 0.5f);
        if (reise.fertig()) saeule(feuer, Vec3(1.0f, 0.9f, 0.6f), 0.55f, 1.0f);
        else if (reise.gefundenZahl() == SCHREINE) saeule(feuer, Vec3(1.0f, 0.95f, 0.85f), 0.45f, 0.8f);
    }
    glEnable(GL_CULL_FACE);
    glDepthMask(GL_TRUE);
    glDisable(GL_BLEND);
    maler.deckkraft(1.0f);
    maler.leuchten(0.0f);
    maler.toenung(Vec3(1.0f, 1.0f, 1.0f));
    maler.modell(einheit());
}

void Spiel::handZeichnen(const Blicksystem& b) {
    if (titelOffen) return;
    Mat4 lage;
    const Vec3 spalten[4] = {b.rechts, b.oben, b.blick * -1.0f, b.auge};
    for (int s = 0; s < 4; ++s) {
        lage.m[s * 4 + 0] = spalten[s].x;
        lage.m[s * 4 + 1] = spalten[s].y;
        lage.m[s * 4 + 2] = spalten[s].z;
    }
    glClear(GL_DEPTH_BUFFER_BIT);
    float wippen = std::sin(spieler.laufphase()) * 0.012f;
    float hieb = std::sin(schlag * PI);
    const Modellteil* picke = modelle.teil("picke_standard");
    if (picke) {
        maler.stoff(Stoff::Modell);
        maler.modell(lage * verschiebung(Vec3(0.47f - hieb * 0.16f, -0.52f + wippen + hieb * 0.1f, -0.82f - hieb * 0.12f)) *
                     drehungY(1.25f) * drehungZ(0.42f + hieb * 1.0f) * skalierung(Vec3(0.62f, 0.62f, 0.62f)));
        maler.zeichnen(picke->netz);
    }
    unsigned char hand = TASCHE[handFach];
    float gross = hand == ENDERPERLE ? 0.9f : 0.2f;
    maler.stoff(hand == ENDERPERLE ? Stoff::Modell : Stoff::Block);
    maler.modell(lage * verschiebung(Vec3(-0.5f, -0.4f - wippen, -0.85f)) * drehungX(0.3f) * drehungY(0.7f) * skalierung(Vec3(gross, gross, gross)));
    if (hand == ENDERPERLE) maler.leuchten(0.5f);
    maler.zeichnen(hand == ENDERPERLE ? kugel : blockbild[hand]);
    maler.leuchten(0.0f);
    maler.stoff(Stoff::Modell);
    maler.modell(einheit());
}

void Spiel::bildBauen() {
    const float sichtfeld = bogen(74.0f);
    Blicksystem b;
    b.auge = spieler.auge();
    b.blick = normiert(spieler.blick());
    b.rechts = normiert(kreuz(b.blick, Vec3(0.0f, 1.0f, 0.0f)));
    b.oben = normiert(kreuz(b.rechts, b.blick));

    float winkel = tageszeit * TAU;
    Umgebung u;
    u.sonne = normiert(Vec3(std::cos(winkel) * 0.85f, std::sin(winkel) * 0.85f, 0.42f - 0.12f * std::cos(winkel)));
    if (std::sin(winkel) < 0.0f) u.sonne = normiert(Vec3(u.sonne.x, u.sonne.y - 0.02f, u.sonne.z));
    u.tag = sanft(-0.16f, 0.3f, u.sonne.y);
    float abend = klemme(1.0f - std::fabs(u.sonne.y - 0.05f) * 2.7f, 0.0f, 1.0f);
    bool tagsueber = u.sonne.y > -0.02f;
    u.lichtweg = tagsueber ? u.sonne : u.sonne * -1.0f;
    if (u.lichtweg.y < 0.12f) u.lichtweg.y = 0.12f;
    u.lichtweg = normiert(u.lichtweg);
    float kraft = sanft(0.0f, 0.16f, std::fabs(u.sonne.y + 0.02f));
    u.lichtfarbe = tagsueber ? mische(Vec3(2.95f, 2.62f, 2.12f), Vec3(2.7f, 1.25f, 0.5f), abend) * kraft : Vec3(0.12f, 0.17f, 0.3f) * kraft;
    u.himmel = mische(Vec3(0.045f, 0.065f, 0.13f), Vec3(0.52f, 0.68f, 0.92f), u.tag);
    u.boden = mische(Vec3(0.02f, 0.024f, 0.04f), Vec3(0.27f, 0.24f, 0.18f), u.tag);
    u.lampe = jon.ort();
    u.lampenkraft = sanft(0.45f, 0.1f, u.tag) * 1.1f;
    u.auge = b.auge;
    u.zeit = zeit;
    u.sichtweite = sichtweite;
    u.fest = reise.fertig() ? 1.0f : 0.0f;
    u.sicht = blickRichtung(b.auge, b.auge + b.blick, Vec3(0.0f, 1.0f, 0.0f));
    u.projektion = perspektive(sichtfeld, fenster.seitenverhaeltnis(), 0.06f, 620.0f);

    glEnable(GL_DEPTH_TEST);
    glEnable(GL_CULL_FACE);
    glCullFace(GL_BACK);
    glFrontFace(GL_CCW);
    glDisable(GL_BLEND);

    maler.schattenBeginnen(b.auge + b.blick * 18.0f, u.lichtweg);
    weltZeichnen(86.0f);
    maler.schattenEnden();

    maler.bildBeginnen(fenster.breite(), fenster.hoehe());
    himmel.zeichnen(b.blick, b.rechts, b.oben, u.sonne, u.tag, sichtfeld, fenster.seitenverhaeltnis(), zeit, u.fest);
    maler.weltBeginnen(u);
    weltZeichnen(sichtweite);

    if (ziel.getroffen && !titelOffen) {
        maler.modell(verschiebung(Vec3(static_cast<float>(ziel.x) + 0.5f, static_cast<float>(ziel.y) + 0.5f, static_cast<float>(ziel.z) + 0.5f)));
        maler.zeichnen(rahmen);
    }
    for (const Zuender& z : zuender) {
        float puls = 0.5f + 0.5f * std::sin(z.rest * 22.0f);
        float m = 1.02f + puls * 0.05f;
        maler.stoff(Stoff::Block);
        maler.leuchten(puls * 2.0f);
        maler.modell(verschiebung(Vec3(static_cast<float>(z.x) + 0.5f, static_cast<float>(z.y) + 0.5f, static_cast<float>(z.z) + 0.5f)) * skalierung(Vec3(m, m, m)));
        maler.zeichnen(blockbild[TNT]);
        maler.stoff(Stoff::Modell);
        maler.leuchten(0.0f);
    }
    maler.modell(einheit());

    glEnable(GL_BLEND);
    glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
    glDisable(GL_CULL_FACE);
    glDepthMask(GL_FALSE);
    welt.zeichnenWasser(maler, b.auge, sichtweite);
    glDepthMask(GL_TRUE);
    glEnable(GL_CULL_FACE);
    glDisable(GL_BLEND);

    leuchtendes(u);
    if (!start.ohneAnzeige) {
        maler.weltBeginnen(u);
        handZeichnen(b);
    }
    maler.bildAbschliessen(blitz);
    anzeige();
}

std::vector<std::string> Spiel::umbrechen(const std::string& text, float breite, float mass) const {
    std::vector<std::string> zeilen;
    std::string zeile;
    size_t i = 0;
    while (i < text.size()) {
        size_t ende = text.find(' ', i);
        if (ende == std::string::npos) ende = text.size();
        std::string wort = text.substr(i, ende - i);
        std::string probe = zeile.empty() ? wort : zeile + " " + wort;
        if (!zeile.empty() && schrift.textBreite(probe, mass) > breite) {
            zeilen.push_back(zeile);
            zeile = wort;
        } else {
            zeile = probe;
        }
        i = ende + 1;
    }
    if (!zeile.empty()) zeilen.push_back(zeile);
    return zeilen;
}

void Spiel::absatz(float mitte, float y, float breite, const std::string& text, Farbe farbe, float mass) {
    for (const std::string& zeile : umbrechen(text, breite, mass)) {
        schrift.textMittig(mitte, y, zeile, farbe, mass);
        y += schrift.zeilenhoehe(mass) * 1.18f;
    }
}

void Spiel::leisteZeichnen() {
    const float breite = static_cast<float>(fenster.breite());
    const float hoehe = static_cast<float>(fenster.hoehe());
    const int zahl = taschenzahl();
    float feld = std::min(52.0f, (breite - 80.0f) / static_cast<float>(zahl) - 4.0f);
    float leiste = static_cast<float>(zahl) * (feld + 4.0f) + 8.0f;
    float lx = breite * 0.5f - leiste * 0.5f;
    float ly = hoehe - feld - 26.0f;

    schrift.beginnen(fenster.breite(), fenster.hoehe());
    schrift.flaeche(lx, ly, leiste, feld + 12.0f, GRUND);
    for (int i = 0; i < zahl; ++i) {
        float x = lx + 6.0f + static_cast<float>(i) * (feld + 4.0f);
        bool an = i == handFach;
        schrift.flaeche(x, ly + 6.0f, feld, feld, an ? Farbe(1.0f, 0.86f, 0.45f, 0.26f) : Farbe(1.0f, 1.0f, 1.0f, 0.06f));
        if (an) schrift.rahmen(x - 2.0f, ly + 4.0f, feld + 4.0f, feld + 4.0f, 2.0f, Farbe(1.0f, 0.84f, 0.42f, 1.0f));
    }
    schrift.beenden();

    glEnable(GL_DEPTH_TEST);
    glEnable(GL_CULL_FACE);
    glDisable(GL_BLEND);
    Umgebung u;
    u.direkt = true;
    u.projektion = orthogonal(0.0f, breite, 0.0f, hoehe, -200.0f, 200.0f);
    u.auge = Vec3(breite * 0.5f, hoehe * 0.5f, 400.0f);
    u.sonne = u.lichtweg = normiert(Vec3(0.45f, 0.9f, 0.75f));
    u.lichtfarbe = Vec3(2.1f, 2.0f, 1.8f);
    u.himmel = Vec3(0.75f, 0.8f, 0.9f);
    u.boden = Vec3(0.35f, 0.33f, 0.3f);
    maler.weltBeginnen(u);
    for (int i = 0; i < zahl; ++i) {
        float x = lx + 6.0f + static_cast<float>(i) * (feld + 4.0f) + feld * 0.5f;
        float y = hoehe - (ly + 6.0f + feld * 0.5f);
        bool rund = TASCHE[i] == ENDERPERLE;
        float m = feld * (rund ? 2.0f : 0.54f);
        maler.stoff(rund ? Stoff::Modell : Stoff::Block);
        maler.modell(verschiebung(Vec3(x, y, 0.0f)) * drehungX(0.5f) * drehungY(-0.78f) * skalierung(Vec3(m, m, m)));
        maler.zeichnen(rund ? kugel : blockbild[TASCHE[i]]);
    }
    maler.stoff(Stoff::Modell);

    schrift.beginnen(fenster.breite(), fenster.hoehe());
    for (int i = 0; i < std::min(zahl, 9); ++i) {
        float x = lx + 6.0f + static_cast<float>(i) * (feld + 4.0f);
        schrift.text(x + 3.0f, ly + 4.0f, std::to_string(i + 1), Farbe(1.0f, 1.0f, 1.0f, 0.85f), 0.66f);
    }
    schrift.textMittig(breite * 0.5f, ly - schrift.zeilenhoehe() - 4.0f, blockart(TASCHE[handFach]).name, HELL, 0.95f);
}

void Spiel::kompassZeichnen() {
    const float breite = static_cast<float>(fenster.breite());
    const float mitte = breite * 0.5f;
    const float halb = std::min(260.0f, breite * 0.28f);
    const float zeile = schrift.zeilenhoehe();
    const Bauplan& plan = welt.plan();
    Vec3 fuss = spieler.fuesse();
    auto stelle = [&](float winkel) { return winkelDifferenz(winkel, spieler.gierung()) / bogen(75.0f); };

    schrift.flaeche(mitte - halb, 14.0f, halb * 2.0f, 30.0f, GRUND);
    const char* namen[8] = {"S", "SO", "O", "NO", "N", "NW", "W", "SW"};
    for (int i = 0; i < 24; ++i) {
        float s = stelle(static_cast<float>(i) * TAU / 24.0f);
        if (std::fabs(s) > 0.96f) continue;
        float x = mitte + s * halb;
        float sicht = 1.0f - std::fabs(s) * 0.7f;
        if (i % 3 == 0) {
            schrift.textMittig(x, 18.0f, namen[i / 3], Farbe(1.0f, 1.0f, 1.0f, sicht), i % 6 == 0 ? 0.95f : 0.72f);
        } else {
            schrift.flaeche(x - 0.5f, 26.0f, 1.0f, 7.0f, Farbe(1.0f, 1.0f, 1.0f, 0.4f * sicht));
        }
    }
    auto marke = [&](Vec3 ort, Vec3 farbe, bool gross) {
        float s = klemme(stelle(std::atan2(ort.x - fuss.x, ort.z - fuss.z)), -0.97f, 0.97f);
        float g = gross ? 7.0f : 4.0f;
        for (int k = 0; k < static_cast<int>(g); ++k) {
            float w = g - static_cast<float>(k);
            schrift.flaeche(mitte + s * halb - w, 45.0f + static_cast<float>(k), w * 2.0f, 1.0f, Farbe(farbe, 1.0f));
        }
    };
    std::string text;
    Farbe farbe = HELL;
    auto weg = [&](Vec3 ort) {
        float dx = ort.x - fuss.x;
        float dz = ort.z - fuss.z;
        return std::to_string(static_cast<int>(std::lround(std::sqrt(dx * dx + dz * dz)))) + " m";
    };
    if (gastwelt) {
        text = "Gemeinsam bauen in der Welt deines Freundes";
    } else {
        int naechster = reise.naechster(plan, fuss);
        Vec3 feuer(static_cast<float>(plan.feuerX) + 0.5f, 0.0f, static_cast<float>(plan.feuerZ) + 0.5f);
        for (int i = 0; i < SCHREINE; ++i) {
            if (!reise.hat(i)) marke(plan.schreine[static_cast<size_t>(i)].kristall, schreinart(i).farbe, i == naechster);
        }
        if (naechster >= 0) {
            text = std::string(schreinart(naechster).name) + "  ·  " + weg(plan.schreine[static_cast<size_t>(naechster)].kristall);
            farbe = Farbe(mische(schreinart(naechster).farbe, Vec3(1.0f, 1.0f, 1.0f), 0.35f), 1.0f);
        } else if (!reise.fertig()) {
            marke(feuer, Vec3(1.0f, 0.95f, 0.8f), true);
            text = "Bring die Kristalle zum Leuchtfeuer  ·  " + weg(feuer);
        } else {
            marke(feuer, Vec3(1.0f, 0.88f, 0.5f), false);
            text = "Der Stern leuchtet. Bau, was du willst.";
        }
    }
    float w = schrift.textBreite(text, 0.95f) + 28.0f;
    schrift.flaeche(mitte - w * 0.5f, 56.0f, w, zeile + 10.0f, GRUND);
    schrift.textMittig(mitte, 61.0f, text, farbe, 0.95f);

    int minuten = static_cast<int>(std::fmod(tageszeit * 24.0f + 6.0f, 24.0f) * 60.0f);
    char uhr[96];
    std::snprintf(uhr, sizeof(uhr), "%s  ·  %02d:%02d", welt.bezirkName(static_cast<int>(std::floor(fuss.x)), static_cast<int>(std::floor(fuss.z))).c_str(), minuten / 60, minuten % 60);
    float ub = schrift.textBreite(uhr, 0.9f) + 24.0f;
    schrift.flaeche(16.0f, 14.0f, ub, zeile + 10.0f, GRUND);
    schrift.text(28.0f, 19.0f, uhr, HELL, 0.9f);

    if (!gastwelt) {
        const float g = 26.0f;
        float x = breite - 16.0f - static_cast<float>(SCHREINE) * (g + 6.0f) - 6.0f;
        schrift.flaeche(x, 14.0f, static_cast<float>(SCHREINE) * (g + 6.0f) + 6.0f, g + 12.0f, GRUND);
        for (int i = 0; i < SCHREINE; ++i) {
            float mx = x + 6.0f + static_cast<float>(i) * (g + 6.0f) + g * 0.5f;
            bool an = reise.hat(i);
            for (int k = 0; k < static_cast<int>(g); ++k) {
                float t = std::fabs(static_cast<float>(k) - g * 0.5f) / (g * 0.5f);
                float halbbreite = (1.0f - t) * g * 0.34f;
                Vec3 f = an ? schreinart(i).farbe * (0.7f + 0.3f * (1.0f - static_cast<float>(k) / g)) : Vec3(1.0f, 1.0f, 1.0f);
                schrift.flaeche(mx - halbbreite, 20.0f + static_cast<float>(k), halbbreite * 2.0f, 1.0f, Farbe(f, an ? 1.0f : 0.16f));
            }
            if (reise.steht(i)) schrift.flaeche(mx - 7.0f, 48.0f, 14.0f, 2.0f, Farbe(1.0f, 0.86f, 0.45f, 1.0f));
        }
    }
}

void Spiel::tafelnZeichnen() {
    const float breite = static_cast<float>(fenster.breite());
    const float hoehe = static_cast<float>(fenster.hoehe());
    const float mitte = breite * 0.5f;
    const float zeile = schrift.zeilenhoehe();
    if (menueOffen) {
        const float w = 340.0f;
        const float h = zeile * 9.0f + 44.0f;
        float x = mitte - w * 0.5f;
        float y = hoehe * 0.5f - h * 0.5f;
        schrift.flaeche(x, y, w, h, Farbe(0.05f, 0.06f, 0.09f, 0.92f));
        schrift.flaeche(x, y, w, 3.0f, Farbe(1.0f, 0.84f, 0.42f, 1.0f));
        schrift.textMittig(mitte, y + 16.0f, "Was soll Mini Jon bauen?", HELL, 1.1f);
        for (int i = 0; i < 5; ++i) {
            float ey = y + 30.0f + zeile * 1.4f + static_cast<float>(i) * zeile * 1.3f;
            schrift.flaeche(x + 24.0f, ey - 1.0f, 24.0f, zeile + 2.0f, Farbe(1.0f, 1.0f, 1.0f, 0.14f));
            schrift.textMittig(x + 36.0f, ey, std::to_string(i + 1), HELL, 0.95f);
            schrift.text(x + 62.0f, ey, bauwerkName(BAUWERKE[i]), HELL, 1.0f);
        }
        schrift.textMittig(mitte, y + h - zeile - 10.0f, "T oder Esc schließt", LEISE, 0.82f);
    }
    if (pauseOffen && !koopSchirm.offen()) {
        const Reglerort tafel = pausentafel();
        const float w = tafel.breite;
        const float h = tafel.hoehe;
        const float x = tafel.x;
        const float y = tafel.y;
        schrift.flaeche(0.0f, 0.0f, breite, hoehe, Farbe(0.02f, 0.03f, 0.05f, 0.45f));
        schrift.flaeche(x, y, w, h, Farbe(0.05f, 0.06f, 0.09f, 0.94f));
        schrift.flaeche(x, y, w, 3.0f, Farbe(1.0f, 0.84f, 0.42f, 1.0f));
        schrift.textMittig(mitte, y + 14.0f, "Pause und Einstellungen", HELL, 1.3f);
        const char* reglernamen[REGLER] = {"Mausempfindlichkeit", "Sichtweite", "Lautstärke"};
        for (int i = 0; i < REGLER; ++i) {
            Reglerort r = reglerort(i);
            float wert = klemme(reglerwert(i), 0.0f, 1.0f);
            float bahn = r.y + r.hoehe * 0.5f;
            bool an = reglerAktiv == i;
            schrift.text(x + 40.0f, r.y + 3.0f, reglernamen[i], HELL, 1.0f);
            schrift.flaeche(r.x, bahn - 3.0f, r.breite, 6.0f, Farbe(1.0f, 1.0f, 1.0f, 0.2f));
            schrift.flaeche(r.x, bahn - 3.0f, r.breite * wert, 6.0f, Farbe(1.0f, 0.84f, 0.42f, 1.0f));
            float g = an ? 9.0f : 7.0f;
            schrift.flaeche(r.x + r.breite * wert - g, bahn - g, g * 2.0f, g * 2.0f, an ? Farbe(1.0f, 0.93f, 0.7f, 1.0f) : Farbe(1.0f, 0.84f, 0.42f, 1.0f));
            std::string zahl = i == 0 ? std::to_string(static_cast<int>(std::lround(spieler.mausstufe() * 100.0f))) + " %"
                               : (i == 1 ? std::to_string(radius) + " Felder" : std::to_string(static_cast<int>(std::lround(lautstaerke * 100.0f))) + " %");
            schrift.text(r.x + r.breite + 24.0f, r.y + 3.0f, zahl, Farbe(1.0f, 0.86f, 0.5f, 1.0f), 1.0f);
        }
        schrift.flaeche(x + 40.0f, y + 24.0f + zeile * 6.15f, w - 80.0f, 1.0f, Farbe(1.0f, 1.0f, 1.0f, 0.16f));
        const char* tasten[12][2] = {{"WASD, Umschalt, Leertaste", "laufen, rennen, springen (halten)"},
                                     {"Links / Rechts", "Block abbauen / setzen"},
                                     {"1 bis 9, Mausrad", "Block wählen"},
                                     {"T", "Mini Jon baut für dich"},
                                     {"Enderperle rechts werfen", "dorthin versetzen"},
                                     {"E", "Tier streicheln"},
                                     {"F", "fliegen, außer an den Schreinen"},
                                     {"K", "mit Freunden spielen"},
                                     {"Plus / Minus", "Maus schneller / langsamer"},
                                     {"F5 / F6", "kürzere / weitere Sicht"},
                                     {"H, P, F11", "Anzeige, Foto, Vollbild"},
                                     {"Umschalt und Links", reise.raeumt() ? "27 Blöcke auf einmal räumen" : "Großer Schlag, noch nicht gefunden"}};
        for (int i = 0; i < 12; ++i) {
            float ey = y + 24.0f + zeile * 6.4f + static_cast<float>(i) * zeile * 1.02f;
            schrift.text(x + 40.0f, ey, tasten[i][0], Farbe(1.0f, 0.86f, 0.5f, 1.0f), 0.92f);
            schrift.text(x + 300.0f, ey, tasten[i][1], HELL, 0.92f);
        }
        schrift.textMittig(mitte, y + h - zeile - 12.0f, "Klick neben die Tafel: weiterspielen      Esc: speichern und beenden", LEISE, 0.92f);
    }
}

void Spiel::anzeige() {
    if (!anzeigeAn && !pauseOffen) return;
    const float breite = static_cast<float>(fenster.breite());
    const float hoehe = static_cast<float>(fenster.hoehe());
    const float mitte = breite * 0.5f;
    const float zeile = schrift.zeilenhoehe();

    if (titelOffen) {
        schrift.beginnen(fenster.breite(), fenster.hoehe());
        schrift.flaeche(0.0f, 0.0f, breite, hoehe, Farbe(0.03f, 0.05f, 0.09f, 0.42f));
        schrift.beenden();
        titel.beginnen(fenster.breite(), fenster.hoehe());
        titel.textMittig(mitte, hoehe * 0.2f, "Blockwelt", Farbe(1.0f, 0.95f, 0.82f, 1.0f), 1.9f);
        titel.beenden();
        schrift.beginnen(fenster.breite(), fenster.hoehe());
        absatz(mitte, hoehe * 0.2f + 110.0f, 620.0f,
               "Der Stern über dem Leuchtfeuer ist in fünf Kristalle zersprungen. Finde die Schreine, löse ihre Aufgaben und bring das Licht zurück. Jeder Kristall schenkt dir etwas. Mini Jon baut für dich mit.",
               HELL, 1.15f);
        std::string stand = reise.fertig() ? "Dein Stern leuchtet schon. Bau weiter, so lange du magst." : (reise.gefundenZahl() ? "Du hast " + std::to_string(reise.gefundenZahl()) + " von 5 Kristallen gefunden." : "Deine Reise beginnt hier.");
        schrift.textMittig(mitte, hoehe * 0.2f + 110.0f + zeile * 6.2f, stand, Farbe(1.0f, 0.84f, 0.46f, 1.0f), 1.05f);
        float puls = 0.75f + 0.25f * std::sin(zeit * 3.0f);
        schrift.textMittig(mitte, hoehe * 0.8f, "Klick, um loszugehen", Farbe(1.0f, 1.0f, 1.0f, puls), 1.25f);
        schrift.textMittig(mitte, hoehe * 0.8f + zeile * 2.0f, "Alle Tasten findest du mit Esc", LEISE, 0.9f);
        schrift.beenden();
        return;
    }

    leisteZeichnen();
    if (!pauseOffen && !menueOffen && !koopSchirm.offen()) {
        const Farbe kreuzfarbe(1.0f, 1.0f, 1.0f, 0.8f);
        schrift.flaeche(mitte - 9.0f, hoehe * 0.5f - 1.0f, 18.0f, 2.0f, kreuzfarbe);
        schrift.flaeche(mitte - 1.0f, hoehe * 0.5f - 9.0f, 2.0f, 18.0f, kreuzfarbe);
        int wer = tiere.zielt(spieler.auge(), normiert(spieler.blick()));
        if (wer >= 0) {
            std::string text = std::string("E  ") + Tierwelt::name(tiere.alle()[static_cast<size_t>(wer)].art) + " streicheln";
            float w = schrift.textBreite(text, 0.95f) + 24.0f;
            schrift.flaeche(mitte - w * 0.5f, hoehe * 0.5f + 34.0f, w, zeile + 10.0f, GRUND);
            schrift.textMittig(mitte, hoehe * 0.5f + 39.0f, text, HELL, 0.95f);
        }
    }
    kompassZeichnen();

    float unten = hoehe - 130.0f;
    if (meldungZeit > 0.0f && !meldung.empty()) {
        float sicht = klemme(meldungZeit * 1.6f, 0.0f, 1.0f);
        float w = schrift.textBreite(meldung, 0.95f) + 28.0f;
        schrift.flaeche(mitte - w * 0.5f, unten - 6.0f, w, zeile + 12.0f, Farbe(0.05f, 0.06f, 0.09f, 0.72f * sicht));
        schrift.textMittig(mitte, unten, meldung, Farbe(HELL.r, HELL.g, HELL.b, sicht), 0.95f);
        unten -= zeile + 22.0f;
    }
    if (jon.spruchZeit() > 0.0f && !jon.spruch().empty() && karteZeit <= 0.0f) {
        float sicht = klemme(jon.spruchZeit() * 1.4f, 0.0f, 1.0f);
        std::vector<std::string> zeilen = umbrechen(jon.spruch(), 520.0f, 1.0f);
        float w = 0.0f;
        for (const std::string& z : zeilen) w = std::max(w, schrift.textBreite(z, 1.0f));
        w += 44.0f;
        float h = static_cast<float>(zeilen.size()) * zeile * 1.18f + zeile + 22.0f;
        float y = unten - h;
        schrift.flaeche(mitte - w * 0.5f, y, w, h, Farbe(0.05f, 0.06f, 0.09f, 0.8f * sicht));
        schrift.flaeche(mitte - w * 0.5f, y, 3.0f, h, Farbe(1.0f, 0.82f, 0.36f, sicht));
        schrift.text(mitte - w * 0.5f + 20.0f, y + 8.0f, "Mini Jon", Farbe(1.0f, 0.82f, 0.36f, sicht), 0.82f);
        for (size_t i = 0; i < zeilen.size(); ++i) {
            schrift.text(mitte - w * 0.5f + 20.0f, y + 12.0f + zeile * (0.85f + static_cast<float>(i) * 1.18f), zeilen[i], Farbe(HELL.r, HELL.g, HELL.b, sicht), 1.0f);
        }
    }
    bool finale = finaleUhr > 0.0f;
    if (karteZeit > 0.0f || finale) {
        float sicht = finale ? klemme(std::min(finaleUhr, 16.0f - finaleUhr), 0.0f, 1.0f) : klemme(std::min(karteZeit, 7.5f - karteZeit) * 2.0f, 0.0f, 1.0f);
        float y = hoehe * 0.2f;
        std::string kopf = finale ? "Der Stern leuchtet wieder" : karteTitel;
        Vec3 farbe = finale ? Vec3(1.0f, 0.88f, 0.5f) : karteFarbe;
        schrift.flaeche(0.0f, y - 12.0f, breite, zeile * 2.4f + 92.0f, Farbe(0.03f, 0.04f, 0.07f, 0.62f * sicht));
        schrift.flaeche(0.0f, y - 12.0f, breite, 2.0f, Farbe(farbe, sicht));
        schrift.textMittig(mitte, y + 72.0f, finale ? "Fünf Schreine, fünf Kristalle, ein Licht. Diese Welt gehört jetzt dir." : karteText, Farbe(HELL.r, HELL.g, HELL.b, sicht), 1.15f);
        schrift.textMittig(mitte, y - 2.0f, finale ? "Blockwelt" : karteZeile, Farbe(LEISE.r, LEISE.g, LEISE.b, sicht), 0.9f);
        schrift.beenden();
        titel.beginnen(fenster.breite(), fenster.hoehe());
        titel.textMittig(mitte, y + 16.0f, kopf, Farbe(mische(farbe, Vec3(1.0f, 1.0f, 1.0f), 0.3f), sicht), 1.0f);
        titel.beenden();
        schrift.beginnen(fenster.breite(), fenster.hoehe());
    }
    tafelnZeichnen();
    koopSchirm.randzeile(schrift, koop, fenster.breite(), fenster.hoehe());
    koopSchirm.zeichnen(schrift, koop, fenster.breite(), fenster.hoehe());
    schrift.beenden();
}

}
