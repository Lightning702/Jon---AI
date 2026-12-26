#include "Plan.h"
#include "../core/FileSystem.h"
#include "../core/Log.h"

namespace klinik {

namespace {

std::vector<std::string> teilen(const std::string& zeile) {
    std::vector<std::string> aus;
    size_t von = 0;
    while (true) {
        size_t bis = zeile.find('|', von);
        aus.push_back(zeile.substr(von, bis == std::string::npos ? bis : bis - von));
        if (bis == std::string::npos) break;
        von = bis + 1;
    }
    return aus;
}

float zahl(const std::string& s) { return (float)std::atof(s.c_str()); }

int ebeneNamens(const std::string& s) {
    if (s == "k") return EBENE_KELLER;
    if (s == "e") return EBENE_ERD;
    if (s == "s1") return EBENE_CHIRURGIE;
    if (s == "s2") return EBENE_STATION;
    return EBENE_PARK;
}

}

bool Plan::laden(const std::string& pfad) {
    *this = Plan();
    std::string text;
    if (!echo::fs::readText(pfad, text)) {
        LOG_ERROR("Bauplan fehlt: %s", pfad.c_str());
        return false;
    }
    size_t von = 0;
    while (von < text.size()) {
        size_t bis = text.find('\n', von);
        if (bis == std::string::npos) bis = text.size();
        std::string zeile = text.substr(von, bis - von);
        von = bis + 1;
        while (!zeile.empty() && (zeile.back() == '\r' || zeile.back() == ' ')) zeile.pop_back();
        if (zeile.empty()) continue;
        std::vector<std::string> t = teilen(zeile);
        if (t[0] == "raum" && t.size() >= 11) {
            Raum r;
            r.ebene = ebeneNamens(t[1]);
            r.name = t[2];
            r.x0 = zahl(t[3]); r.z0 = zahl(t[4]); r.x1 = zahl(t[5]); r.z1 = zahl(t[6]);
            r.boden = t[7]; r.wand = t[8]; r.decke = t[9]; r.titel = t[10];
            raeume.push_back(r);
        } else if (t[0] == "loch" && t.size() >= 7 && !raeume.empty()) {
            Loch l;
            l.wand = t[1][0];
            l.a = zahl(t[2]); l.b = zahl(t[3]); l.unten = zahl(t[4]); l.oben = zahl(t[5]);
            l.tuer = t[6] == "tuer";
            raeume.back().loecher.push_back(l);
        } else if (t[0] == "aussen" && t.size() >= 8) {
            AussenLoch a;
            a.ebene = ebeneNamens(t[1]);
            a.loch.wand = t[2][0];
            a.loch.a = zahl(t[3]); a.loch.b = zahl(t[4]); a.loch.unten = zahl(t[5]); a.loch.oben = zahl(t[6]);
            a.loch.tuer = t[7] == "tuer";
            a.loch.blind = t[7] == "blind";
            aussen.push_back(a);
        } else if (t[0] == "tuer" && t.size() >= 9) {
            TuerPlan p;
            p.ebene = ebeneNamens(t[1]);
            p.x = zahl(t[2]); p.z = zahl(t[3]);
            p.laengsX = t[4] == "x";
            p.art = t[5];
            p.breit = zahl(t[6]); p.hoch = zahl(t[7]);
            p.schloss = t[8];
            tueren.push_back(p);
        } else if (t[0] == "ding" && t.size() >= 9) {
            DingPlan d;
            d.ebene = ebeneNamens(t[1]);
            d.name = t[2];
            d.ort = Vec3(zahl(t[3]), zahl(t[4]) + bodenhoehe(d.ebene), zahl(t[5]));
            d.dreh = zahl(t[6]) * DEG2RAD;
            d.fest = t[7] == "1";
            d.id = t[8] == "-" ? "" : t[8];
            dinge.push_back(d);
        } else if (t[0] == "lampe" && t.size() >= 9) {
            LampePlan l;
            l.ebene = ebeneNamens(t[1]);
            l.ort = Vec3(zahl(t[2]), zahl(t[3]) + bodenhoehe(l.ebene), zahl(t[4]));
            l.kraft = zahl(t[5]);
            l.art = t[6];
            l.flackern = zahl(t[7]);
            l.farbe = t[8];
            lampen.push_back(l);
        } else if (t[0] == "marke" && t.size() >= 9) {
            Marke m;
            m.ebene = ebeneNamens(t[1]);
            m.art = t[2];
            m.name = t[3];
            m.ort = Vec3(zahl(t[4]), zahl(t[5]) + bodenhoehe(m.ebene), zahl(t[6]));
            m.dreh = zahl(t[7]) * DEG2RAD;
            m.wert = std::atoi(t[8].c_str());
            marken.push_back(m);
        }
    }

    Raum tw;
    tw.ebene = EBENE_PARK; tw.name = "treppe_west"; tw.titel = "Treppenhaus West";
    tw.x0 = 0; tw.z0 = 8; tw.x1 = 3.2f; tw.z1 = 14.6f;
    tw.boden = "BETON"; tw.wand = "BETON"; tw.decke = "BETON";
    tw.loecher.push_back({'o', 11.45f, 12.55f, 0.0f, 2.15f, true, false});
    raeume.push_back(tw);
    Raum az;
    az.ebene = EBENE_PARK; az.name = "aufzug"; az.titel = "Aufzug";
    az.x0 = 20.6f; az.z0 = 13.5f; az.x1 = 23.4f; az.z1 = 16.1f;
    az.boden = "METALL"; az.wand = "METALL"; az.decke = "OFFEN";
    az.loecher.push_back({'n', 21.25f, 22.75f, 0.0f, 2.2f, true, false});
    raeume.push_back(az);
    Raum deck;
    deck.ebene = EBENE_PARK; deck.name = "deck"; deck.titel = "Parkdeck";
    deck.x0 = 0; deck.z0 = 0; deck.x1 = BREIT; deck.z1 = TIEF;
    deck.boden = "BETON"; deck.wand = "-"; deck.decke = "-";
    raeume.push_back(deck);
    TuerPlan a;
    a.ebene = EBENE_PARK; a.x = 3.2f; a.z = 12.0f; a.laengsX = false; a.art = "metall"; a.schloss = "-";
    tueren.push_back(a);
    TuerPlan b;
    b.ebene = EBENE_PARK; b.x = 22.0f; b.z = 13.5f; b.laengsX = true; b.art = "aufzug"; b.breit = 1.5f; b.hoch = 2.2f; b.schloss = "strom";
    tueren.push_back(b);
    return !raeume.empty() && !marken.empty();
}

const Marke* Plan::marke(const std::string& art, const std::string& name, int wert) const {
    for (const Marke& m : marken)
        if (m.art == art && m.name == name && (wert < 0 || m.wert == wert)) return &m;
    return nullptr;
}

int Plan::raumBei(int ebene, float x, float z) const {
    for (size_t i = 0; i < raeume.size(); i++)
        if (raeume[i].ebene == ebene && raeume[i].enthaelt(x, z)) return (int)i;
    return -1;
}

int Plan::raumNamens(int ebene, const std::string& name) const {
    for (size_t i = 0; i < raeume.size(); i++)
        if (raeume[i].ebene == ebene && raeume[i].name == name) return (int)i;
    return -1;
}

}
