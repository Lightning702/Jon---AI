#include "Klinik.h"
#include "../core/Log.h"

using namespace echo;

namespace klinik {

int Klinik::selbsttest() {
    int gut = 0, schlecht = 0;
    auto pruefe = [&](bool ok, const char* was) {
        if (ok) gut++;
        else schlecht++;
        LOG_INFO("%s  %s", ok ? "ok    " : "FEHLER", was);
    };
    const float DT = 1.0f / 60.0f;
    lage = Lage::Spiel;
    neuesSpiel();
    bool ohneGegner = true;

    auto takt = [&](const Eingabe& e) {
        zeit += DT;
        lampeTot = 0.0f;
        if (ohneGegner) {
            jagd.art = SUCHE_FORT;
            jagd.w.da = false;
            jagd.ruhe = 99.0f;
            starre.clear();
            schreck = Schreck();
            schreckRuhe = 99.0f;
        }
        if (lage == Lage::Lesen) lage = Lage::Spiel;
        if (lage == Lage::Spiel) schritt(e, DT);
    };
    auto drehen = [&](const Vec3& z) { spieler.forceLookAt(z, 1.0f); };
    auto gehenZu = [&](const Vec3& z, float nah, bool rennen) {
        float still = 0.0f;
        Vec3 letzte = spieler.position();
        for (int i = 0; i < 60 * 40; i++) {
            Vec3 d = z - spieler.position();
            float l = length(Vec2(d.x, d.z));
            if (l < nah) return true;
            drehen(Vec3(z.x, spieler.eyePosition().y, z.z));
            Eingabe e;
            e.spieler.move.y = 1.0f;
            e.spieler.sprint = rennen;
            takt(e);
            if (distance(letzte, spieler.position()) < 0.004f) still += DT;
            else still = 0.0f;
            letzte = spieler.position();
            if (still > 1.2f) {
                for (size_t t = 0; t < haus.tueren.size(); t++)
                    if (haus.plan.tueren[t].ebene == ebeneJetzt && !haus.tueren[t].gesperrt && haus.tueren[t].ziel < 0.5f && distance(haus.tueren[t].mitte, spieler.position()) < 1.7f) haus.tuerBewegen((int)t, true, spieler.position());
            }
            if (still > 4.0f) break;
        }
        Vec3 p = spieler.position();
        LOG_INFO("        haengt bei %.2f %.2f %.2f, Ziel %.2f %.2f", p.x, p.y, p.z, z.x, z.z);
        return false;
    };
    auto reise = [&](const Vec3& z, float nah) {
        std::vector<Vec3> w;
        if (!haus.weg(spieler.position(), z, w)) { LOG_INFO("        kein Weg nach %.2f %.2f %.2f", z.x, z.y, z.z); return false; }
        for (size_t i = 0; i < w.size(); i++) {
            for (size_t t = 0; t < haus.tueren.size(); t++) {
                if (haus.plan.tueren[t].ebene != ebeneJetzt || haus.tueren[t].gesperrt || haus.tueren[t].ziel > 0.5f) continue;
                Vec3 m = haus.tueren[t].mitte, a = spieler.position(), b = w[i];
                Vec3 ab = b - a, am = m - a;
                ab.y = am.y = 0;
                float k = clampf(dot(am, ab) / std::max(0.01f, dot(ab, ab)), 0.0f, 1.0f);
                if (length(am - ab * k) > 0.9f) continue;
                if (haus.plan.tueren[t].art == "aufzug") continue;
                haus.tuerBewegen((int)t, true, a);
            }
            for (int k = 0; k < 40; k++) takt(Eingabe());
            bool letzter = i + 1 == w.size();
            if (!gehenZu(w[i], letzter ? nah : 0.22f, false)) return false;
        }
        return true;
    };
    auto greifen = [&](const Vec3& p, Greifbar::Art art) {
        for (int k = 0; k < 8; k++) {
            drehen(p);
            Eingabe e;
            takt(e);
            drehen(p);
            Greifbar g = suchen();
            if (g.art == art) {
                e.benutzen = true;
                takt(e);
                return true;
            }
        }
        Greifbar g = suchen();
        Vec3 q = spieler.position();
        LOG_INFO("        greift %d statt %d, Abstand %.2f, bei %.2f %.2f %.2f", (int)g.art, (int)art, distance(p, spieler.eyePosition()), q.x, q.y, q.z);
        return false;
    };
    auto zuMarke = [&](const char* a, const char* n, int wert, float hoch, Greifbar::Art art) {
        const Marke* m = haus.plan.marke(a, n, wert);
        if (!m) return false;
        Vec3 p = m->ort + Vec3(0, hoch, 0);
        Vec3 boden(m->ort.x, spieler.position().y, m->ort.z);
        if (!reise(boden, 0.3f)) return false;
        return greifen(p, art);
    };
    auto treppe = [&](bool west, int nach) {
        float x0 = west ? 0.0f : 40.8f;
        int von = ebeneBei(spieler.position().y);
        float tz = 12.4f;
        if (!reise(Vec3(x0 + 1.6f, spieler.position().y, 13.0f), 0.4f)) return false;
        while (von != nach) {
            bool ok = true;
            if (nach > von) {
                ok = gehenZu(Vec3(x0 + 0.85f, 0, tz), 0.25f, false) && gehenZu(Vec3(x0 + 0.85f, 0, 8.6f), 0.25f, false) &&
                     gehenZu(Vec3(x0 + 2.40f, 0, 8.6f), 0.25f, false) && gehenZu(Vec3(x0 + 2.40f, 0, tz), 0.25f, false);
                von++;
            } else {
                ok = gehenZu(Vec3(x0 + 2.40f, 0, tz), 0.25f, false) && gehenZu(Vec3(x0 + 2.40f, 0, 8.6f), 0.25f, false) &&
                     gehenZu(Vec3(x0 + 0.85f, 0, 8.6f), 0.25f, false) && gehenZu(Vec3(x0 + 0.85f, 0, tz), 0.25f, false);
                von--;
            }
            if (!ok || std::fabs(spieler.position().y - bodenhoehe(von)) > 0.25f) {
                LOG_INFO("        Treppe endet auf %.2f statt %.2f", spieler.position().y, bodenhoehe(von));
                return false;
            }
        }
        return true;
    };

    pruefe(ebeneBei(spieler.position().y) == EBENE_PARK, "Start auf dem Parkdeck ganz oben");
    pruefe(haus.fenster.size() > 80, "Fassade hat Fenster auf allen Seiten");
    pruefe(zuMarke("ding", "taschenlampe", -1, 0.0f, Greifbar::DING) && stand.lampe, "Taschenlampe von der Motorhaube genommen");
    pruefe(greifen(Vec3(13.0f, 13.0f, 19.4f), Greifbar::AUTO) || reise(Vec3(13.6f, 12, 18.9f), 0.4f), "Auto erreichbar");
    pruefe(treppe(true, EBENE_STATION), "Treppe West: Parkdeck hinunter zur Station");
    for (size_t i = 0; i < haus.tueren.size(); i++)
        if (haus.plan.tueren[i].schloss == "karte") pruefe(haus.tueren[i].gesperrt, "Tuer zur Treppe Ost ist noch gesperrt");
    pruefe(zuMarke("ding", "karte", -1, 0.0f, Greifbar::DING) && stand.karte, "Schluesselkarte genommen");
    pruefe(zuMarke("zettel", "anruf", -1, 0.0f, Greifbar::ZETTEL), "Zettel 1 gelesen");
    pruefe(zuMarke("ding", "rekorder", -1, 0.0f, Greifbar::REKORDER), "Tonband gehoert");
    pruefe(zuMarke("zettel", "kind", -1, 0.0f, Greifbar::ZETTEL), "Zettel 2 gelesen");
    pruefe(treppe(false, EBENE_CHIRURGIE), "Treppe Ost: hinunter zur Chirurgie");
    pruefe(zuMarke("ding", "sicherung", 1, 0.0f, Greifbar::DING), "Sicherung im OP 2");
    pruefe(zuMarke("zettel", "arzt", -1, 0.0f, Greifbar::ZETTEL), "Zettel 3 gelesen");
    pruefe(zuMarke("ding", "batterie2", -1, 0.0f, Greifbar::DING), "Batterien im Labor");
    pruefe(zuMarke("ding", "sicherung", 2, 0.0f, Greifbar::DING), "Sicherung in der Blutbank");
    pruefe(treppe(false, EBENE_ERD), "Treppe Ost: hinunter ins Erdgeschoss");
    pruefe(zuMarke("ding", "sicherung", 3, 0.0f, Greifbar::DING) && stand.sicherungen == 7, "Sicherung in der Kapelle");
    pruefe(zuMarke("ding", "batterie3", -1, 0.0f, Greifbar::DING), "Batterien in der Kueche");
    pruefe(zuMarke("ding", "kellerschluessel", -1, 0.0f, Greifbar::DING), "Kellerschluessel in der Verwaltung");
    pruefe(zuMarke("zettel", "pfoertner", -1, 0.0f, Greifbar::ZETTEL), "Zettel 4 gelesen");
    pruefe(treppe(true, EBENE_KELLER), "Treppe West: hinunter in den Keller");
    pruefe(zuMarke("zettel", "letzte", -1, 0.0f, Greifbar::ZETTEL) && stand.zettel == 31, "Zettel 5 gelesen");
    pruefe(zuMarke("kasten", "sicherungskasten", -1, 1.35f, Greifbar::KASTEN) && stand.eingesetzt, "Sicherungen eingesetzt");
    pruefe(zuMarke("hebel", "generator", -1, 0.0f, Greifbar::HEBEL) && stand.strom, "Generator gestartet");
    pruefe(zuMarke("band", "telefon", -1, 0.0f, Greifbar::TELEFON) && stand.telefon && gutesEnde, "Telefon abgehoben und geantwortet");
    Stand vorFlucht = stand;
    Vec3 telefonOrt = spieler.position();

    pruefe(reise(Vec3(22.0f, bodenhoehe(EBENE_KELLER), 12.4f), 0.3f) && gehenZu(Vec3(22.0f, 0, 14.9f), 0.25f, false), "Aufzug im Keller betreten");
    Eingabe fahren;
    fahren.etage = EBENE_PARK;
    takt(fahren);
    for (int i = 0; i < 60 * 6; i++) takt(Eingabe());
    pruefe(ebeneJetzt == EBENE_PARK && spieler.position().y > 11.8f, "Aufzug faehrt zum Parkdeck");
    pruefe(gehenZu(Vec3(22.0f, 0, 12.5f), 0.3f, true) && reise(Vec3(13.7f, 12, 18.7f), 0.5f), "Zurueck zum Auto");
    for (int i = 0; i < 3; i++) { greifen(Vec3(13.0f, 13.0f, 19.4f), Greifbar::AUTO); for (int k = 0; k < 130; k++) takt(Eingabe()); }
    pruefe(lage == Lage::Schluss && gutesEnde, "Motor springt beim dritten Versuch an, gutes Ende");

    lage = Lage::Spiel;
    stand = vorFlucht;
    aufbauen(vorFlucht);
    stand.telefon = true;
    ohneGegner = false;
    spieler.setPosition(telefonOrt);
    ebeneJetzt = -1;
    ebenenWechsel(EBENE_KELLER);
    aufzugEbene = EBENE_KELLER;
    for (size_t i = 0; i < haus.tueren.size(); i++) if (haus.plan.tueren[i].art == "aufzug" && haus.plan.tueren[i].ebene == EBENE_KELLER) haus.tuerBewegen((int)i, true, telefonOrt);
    jagd.ruhe = 2.6f;
    schreckRuhe = 99.0f;
    std::vector<Vec3> w;
    haus.weg(spieler.position(), Vec3(22.0f, telefonOrt.y, 12.4f), w);
    w.push_back(Vec3(22.0f, telefonOrt.y, 14.9f));
    for (size_t i = 0; i < haus.tueren.size(); i++) if (haus.plan.tueren[i].ebene == EBENE_KELLER && std::fabs(haus.plan.tueren[i].x - 26.5f) < 0.1f) haus.tuerBewegen((int)i, true, telefonOrt);
    for (const Vec3& p : w) if (lage == Lage::Spiel) gehenZu(p, 0.25f, true);
    takt(fahren);
    for (int i = 0; i < 60 * 6 && lage == Lage::Spiel; i++) takt(Eingabe());
    pruefe(lage == Lage::Spiel && ebeneJetzt == EBENE_PARK, "Flucht mit Verfolgerin ist zu schaffen, wenn man rennt");
    lage = Lage::Spiel;

    auto aufstellen = [&](const Vec3& ich, const Vec3& sie) {
        Stand s;
        s.gueltig = s.lampe = s.karte = true;
        s.ort = ich;
        s.schrecken = 0xFFFFFFFFu;
        lage = Lage::Spiel;
        aufbauen(s);
        gesichert = stand;
        starre.clear();
        jagd.w.setzen(haus, "nachtschwester", sie, 0.0f, HALTUNG_HORCHEN);
        jagd.art = SUCHE_LAUSCHT;
        jagd.zeit = -60.0f;
    };
    float y1 = bodenhoehe(EBENE_CHIRURGIE);
    aufstellen(Vec3(12, y1, 12), Vec3(24, y1, 12));
    for (int i = 0; i < 60 * 14 && lage == Lage::Spiel; i++) takt(Eingabe());
    pruefe(lage == Lage::Spiel && jagd.art == SUCHE_LAUSCHT, "Wer still steht, wird nicht gehoert");
    Eingabe laut;
    laut.spieler.move.y = 1.0f;
    laut.spieler.sprint = true;
    aufstellen(Vec3(12, y1, 12), Vec3(24, y1, 12));
    spieler.setOrientation(HALF_PI, 0);
    for (int i = 0; i < 40; i++) takt(laut);
    pruefe(jagd.art == SUCHE_HORCHT || jagd.art == SUCHE_JAGT || lage == Lage::Tod, "Rennen lockt die Nachtschwester an");
    for (int i = 0; i < 60 * 12 && lage == Lage::Spiel; i++) takt(laut);
    pruefe(lage == Lage::Tod, "Sie faengt, wer weiter Laerm macht");
    for (int i = 0; i < 60 * 5 && lage == Lage::Tod; i++) tick(DT);
    pruefe(lage == Lage::Spiel && !jagd.w.da, "Danach geht es am Speicherpunkt weiter");

    aufstellen(Vec3(12, y1, 12), Vec3(20, y1, 12));
    Eingabe leise;
    leise.spieler.move.y = 1.0f;
    leise.spieler.crouch = true;
    spieler.setOrientation(-HALF_PI, 0);
    for (int i = 0; i < 60 * 5; i++) takt(leise);
    pruefe(jagd.art == SUCHE_LAUSCHT, "Schleichen bleibt ungehoert");

    for (size_t i = 0; i < haus.plan.dinge.size(); i++) {
        const DingPlan& d = haus.plan.dinge[i];
        if (d.id != "versteck" || d.ebene != EBENE_CHIRURGIE) continue;
        Vec3 vorn(std::sin(d.dreh), 0, std::cos(d.dreh));
        Vec3 davor = haus.freierPlatz(d.ort + vorn * 0.9f);
        aufstellen(davor, Vec3(24, y1, 12));
        bool rein = greifen(d.ort + vorn * 0.3f + Vec3(0, 1.2f, 0), Greifbar::SPIND) && versteck >= 0;
        jagd.w.ort = haus.freierPlatz(davor + vorn * 0.6f);
        jagd.art = SUCHE_JAGT;
        jagd.ziel = davor;
        for (int k = 0; k < 60 * 6 && lage == Lage::Spiel; k++) takt(Eingabe());
        bool heil = lage == Lage::Spiel;
        jagd.w.da = false;
        jagd.art = SUCHE_FORT;
        jagd.ruhe = 99;
        Eingabe e;
        e.benutzen = true;
        takt(e);
        pruefe(rein && heil && versteck < 0, "Spind versteckt und laesst sich wieder verlassen");
        break;
    }

    int gelaufen = 0;
    for (int k = 0; k < 22; k++) {
        Stand s;
        s.gueltig = s.lampe = s.karte = true;
        static const int EB[22] = { 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0 };
        static const char* NA[22] = { "zimmer_202", "bad", "gang_0", "gang_1", "gang_2", "op_1", "schleuse", "gang_0", "gang_1", "gang_2", "notaufnahme", "kapelle", "warte", "gang_0", "gang_1", "gang_2",
                                      "leichenhalle", "waesche", "kellerlager", "gang_0", "gang_1", "gang_2" };
        for (const Marke& m : haus.plan.marken) if (m.art == "schreck" && m.ebene == EB[k] && m.name == NA[k]) s.ort = haus.freierPlatz(m.ort);
        s.blick = EB[k] % 2 ? HALF_PI : -HALF_PI;
        s.schrecken = 0xFFFFFFFFu & ~(1u << k);
        lage = Lage::Spiel;
        aufbauen(s);
        starre.clear();
        schreckRuhe = 0.0f;
        bool an = false, ab = false;
        for (int i = 0; i < 60 * 16 && !ab; i++) {
            jagd.ruhe = 99.0f;
            Eingabe e;
            if (k == 1) { drehen(Vec3(16.0f, spieler.eyePosition().y, 21.0f)); if (distance(spieler.position(), Vec3(16.0f, spieler.position().y, 21.0f)) > 1.8f) e.spieler.move.y = 0.6f; }
            if (i > 100) spieler.setOrientation(wrapAngle(spieler.yawAngle() + 0.012f), 0);
            takt(e);
            if (schreck.art >= 0) an = true;
            else if (an) ab = true;
        }
        if (an && ab) gelaufen++;
        else LOG_INFO("        Schreck %s: gestartet %d, beendet %d", NA[k], an, ab);
    }
    pruefe(gelaufen == 22, "Alle 22 Schreckmomente laufen von Anfang bis Ende");

    LOG_INFO("KLINIK: %d bestanden, %d fehlgeschlagen", gut, schlecht);
    std::printf("KLINIK: %d bestanden, %d fehlgeschlagen\n", gut, schlecht);
    lage = Lage::Start;
    return schlecht == 0 ? 0 : 1;
}

}
