#include "Haus.h"
#include "../core/Log.h"
#include <queue>

using namespace echo;

namespace klinik {

namespace {

const Vec4 WEISS(1, 1, 1, 1);

void wandstoff(const std::string& art, int ebene, int& oben, Vec4& fo, int& unten, Vec4& fu, float& sockel) {
    Vec4 band = ebene == EBENE_STATION ? Vec4(0.62f, 0.78f, 0.74f, 1) : ebene == EBENE_ERD ? Vec4(0.80f, 0.74f, 0.58f, 1) : Vec4(0.66f, 0.76f, 0.70f, 1);
    oben = MAT_PLASTER;
    fo = Vec4(0.92f, 0.91f, 0.86f, 1);
    unten = MAT_PAINT_WALL;
    fu = band;
    sockel = 1.25f;
    if (art == "KACHEL") { unten = MAT_TILE_WALL_WHITE; fu = WEISS; sockel = 1.9f; }
    else if (art == "KACHELGRUEN") { unten = MAT_TILE_WALL_GREEN; fu = WEISS; sockel = 1.9f; }
    else if (art == "BETON") { oben = MAT_CONCRETE_WALL; unten = MAT_CONCRETE_WALL; fo = Vec4(0.86f, 0.86f, 0.86f, 1); fu = Vec4(0.70f, 0.72f, 0.70f, 1); sockel = 1.2f; }
    else if (art == "METALL") { oben = MAT_STEEL; unten = MAT_STEEL; fo = Vec4(0.8f, 0.8f, 0.8f, 1); fu = Vec4(0.55f, 0.55f, 0.55f, 1); sockel = 0.9f; }
}

int bodenstoff(const std::string& art) {
    if (art == "LINO") return MAT_FLOOR_LINO;
    if (art == "FLIESEN") return MAT_TILE_FLOOR_SMALL;
    if (art == "SCHACH") return MAT_FLOOR_CHECKER;
    if (art == "HOLZ") return MAT_WOOD_OLD;
    if (art == "METALL") return MAT_STEEL;
    return MAT_CONCRETE_FLOOR;
}

Vec3 lampenfarbe(const std::string& f) {
    if (f == "gruen") return Vec3(0.62f, 1.0f, 0.74f);
    if (f == "warm") return Vec3(1.0f, 0.76f, 0.46f);
    if (f == "natrium") return Vec3(1.0f, 0.66f, 0.32f);
    return Vec3(0.80f, 0.92f, 1.0f);
}

float zufall(float s) { return hash11(s * 13.7f + 0.31f); }

}

const Mesh* Haus::modell(const std::string& name) {
    auto it = modelle.find(name);
    if (it != modelle.end()) return it->second.get();
    auto netz = std::make_unique<Mesh>();
    if (!buch.fill(name, *netz)) {
        LOG_ERROR("Modell fehlt: %s", name.c_str());
        netz.reset();
    }
    const Mesh* z = netz.get();
    modelle[name] = std::move(netz);
    return z;
}

void Haus::zeichne(Renderer& r, const Mesh* netz, const Mat4& lage, bool schatten, const Vec4& farbe) {
    if (!netz) return;
    DrawCall d;
    d.mesh = netz;
    d.transform = lage;
    d.tint = farbe;
    d.castShadow = schatten;
    d.bounds = netz->bounds().transformed(lage);
    for (int i = 0; i < (int)netz->subMeshes().size(); i++) {
        d.subIndex = i;
        r.submit(d);
    }
}

void Haus::flaeche(MeshBuilder& b, const Vec3& a, const Vec3& c, const Vec3& d, const Vec3& e, const Vec3& n) {
    if (lengthSq(cross(c - a, d - a)) < 1e-9f) return;
    if (dot(cross(c - a, d - a), n) > 0) b.addQuad(a, c, d, e, n);
    else b.addQuad(a, e, d, c, n);
}

void Haus::sperre(const Vec3& von, const Vec3& bis) {
    Collider c;
    c.center = (von + bis) * 0.5f;
    c.half = (bis - von) * 0.5f;
    c.flags = COL_STATIC | COL_BLOCKS_SIGHT;
    welt.addCollider(c);
}

void Haus::quader(MeshBuilder& b, const Vec3& von, const Vec3& bis, bool kollision) {
    b.addBox((von + bis) * 0.5f, (bis - von) * 0.5f);
    if (kollision) sperre(von, bis);
}

void Haus::wandBauen(MeshBuilder& b, const Seite& s, float u0, float u1, float y0, float y1, const std::vector<Loch>& roh,
                     int oben, const Vec4& fo, int unten, const Vec4& fu, float sockel, float tiefe, float tiefeFenster) {
    std::vector<Loch> l = roh;
    std::sort(l.begin(), l.end(), [](const Loch& a, const Loch& c) { return a.a < c.a; });
    auto stueck = [&](float a, float c, float von, float bis) {
        if (c - a < 0.002f || bis - von < 0.002f) return;
        float naht = y0 + sockel;
        if (von < naht) {
            b.setMaterial(unten);
            b.setColor(fu);
            float o = std::min(bis, naht);
            flaeche(b, s.bei(a, von, 0), s.bei(c, von, 0), s.bei(c, o, 0), s.bei(a, o, 0), s.n);
        }
        if (bis > naht) {
            b.setMaterial(oben);
            b.setColor(fo);
            float v = std::max(von, naht);
            flaeche(b, s.bei(a, v, 0), s.bei(c, v, 0), s.bei(c, bis, 0), s.bei(a, bis, 0), s.n);
        }
    };
    float stand = u0;
    for (const Loch& o : l) {
        stueck(stand, o.a, y0, y1);
        stueck(o.a, o.b, y0, y0 + o.unten);
        stueck(o.a, o.b, y0 + o.oben, y1);
        float t = o.tuer ? tiefe : tiefeFenster;
        float v = y0 + o.unten, h = y0 + o.oben;
        b.setMaterial(oben);
        b.setColor(fo);
        flaeche(b, s.bei(o.a, v, 0), s.bei(o.a, v, t), s.bei(o.a, h, t), s.bei(o.a, h, 0), s.u);
        flaeche(b, s.bei(o.b, v, 0), s.bei(o.b, v, t), s.bei(o.b, h, t), s.bei(o.b, h, 0), -s.u);
        flaeche(b, s.bei(o.a, h, 0), s.bei(o.b, h, 0), s.bei(o.b, h, t), s.bei(o.a, h, t), Vec3(0, -1, 0));
        if (o.unten > 0.01f) flaeche(b, s.bei(o.a, v, 0), s.bei(o.b, v, 0), s.bei(o.b, v, t), s.bei(o.a, v, t), Vec3(0, 1, 0));
        stand = std::max(stand, o.b);
    }
    stueck(stand, u1, y0, y1);
}

void Haus::raumBauen(size_t index) {
    const Raum& r = plan.raeume[index];
    auto teil = std::make_unique<Teilnetz>();
    if (r.name == "deck") {
        raumnetze.push_back(std::move(teil));
        return;
    }
    MeshBuilder b;
    b.setMehrere(true);
    float y = bodenhoehe(r.ebene);
    bool schacht = r.treppe();
    float hoch = schacht ? (r.ebene == EBENE_PARK ? 3.0f : GESCHOSS) : r.aufzug() ? 2.6f : DECKE;
    const float t = 0.1f;
    int oben, unten;
    Vec4 fo, fu;
    float sockel;
    wandstoff(r.wand, r.ebene, oben, fo, unten, fu, sockel);

    struct Kante { char w; Seite s; float a, b; };
    Kante kanten[4] = {
        { 'n', { Vec3(0, 0, r.z0 + t), Vec3(1, 0, 0), Vec3(0, 0, 1) }, r.x0, r.x1 },
        { 's', { Vec3(0, 0, r.z1 - t), Vec3(1, 0, 0), Vec3(0, 0, -1) }, r.x0, r.x1 },
        { 'w', { Vec3(r.x0 + t, 0, 0), Vec3(0, 0, 1), Vec3(1, 0, 0) }, r.z0, r.z1 },
        { 'o', { Vec3(r.x1 - t, 0, 0), Vec3(0, 0, 1), Vec3(-1, 0, 0) }, r.z0, r.z1 }
    };
    for (Kante& k : kanten) {
        std::vector<Loch> l;
        for (const Loch& o : r.loecher) if (o.wand == k.w) l.push_back(o);
        wandBauen(b, k.s, k.a + t, k.b - t, y, y + hoch, l, oben, fo, unten, fu, sockel, t, t + 0.25f);

        std::sort(l.begin(), l.end(), [](const Loch& a, const Loch& c) { return a.a < c.a; });
        float stand = k.a;
        auto block = [&](float a, float c, float von, float bis) {
            if (c - a < 0.01f) return;
            Vec3 p = k.s.bei(a, von, 0), q = k.s.bei(c, bis, t);
            sperre(minv(p, q), maxv(p, q));
            if (von <= y + 0.01f && !r.aufzug() && !schacht) {
                b.setMaterial(r.wand == "BETON" ? MAT_CONCRETE_WALL : MAT_WOOD_OLD);
                b.setColor(r.wand == "KACHEL" || r.wand == "KACHELGRUEN" ? Vec4(0.35f, 0.40f, 0.38f, 1) : Vec4(0.45f, 0.40f, 0.36f, 1));
                Vec3 e = k.s.bei(std::max(a, k.a + t), y, -0.018f), f = k.s.bei(std::min(c, k.b - t), y + 0.11f, 0);
                b.addBox((e + f) * 0.5f, absv(f - e) * 0.5f);
            }
        };
        for (const Loch& o : l) {
            if (!o.tuer) continue;
            block(stand, o.a, y, y + hoch);
            block(o.a, o.b, y + o.oben, y + hoch);
            stand = o.b;
        }
        block(stand, k.b, y, y + hoch);
    }

    if (!schacht) {
        b.setMaterial(bodenstoff(r.boden));
        b.setColor(r.boden == "HOLZ" ? Vec4(0.62f, 0.50f, 0.40f, 1) : Vec4(0.88f, 0.88f, 0.86f, 1));
        flaeche(b, Vec3(r.x0, y, r.z0), Vec3(r.x1, y, r.z0), Vec3(r.x1, y, r.z1), Vec3(r.x0, y, r.z1), Vec3(0, 1, 0));
        b.setMaterial(r.decke == "PLATTEN" ? MAT_CEILING_TILE : r.aufzug() ? MAT_STEEL : MAT_CEILING_CONCRETE);
        b.setColor(Vec4(0.86f, 0.86f, 0.84f, 1));
        float d = y + hoch;
        flaeche(b, Vec3(r.x0, d, r.z0), Vec3(r.x1, d, r.z0), Vec3(r.x1, d, r.z1), Vec3(r.x0, d, r.z1), Vec3(0, -1, 0));
        if (r.ebene != EBENE_PARK) sperre(Vec3(r.x0, y - 0.3f, r.z0), Vec3(r.x1, y, r.z1));
    }
    b.build(teil->netz);
    teil->box = teil->netz.bounds();
    teil->box.grow(0.05f);
    raumnetze.push_back(std::move(teil));
}

void Haus::treppenBauen() {
    struct Lauf { float x0; int von; };
    const Lauf laeufe[] = { { 0.0f, EBENE_KELLER }, { 0.0f, EBENE_ERD }, { 0.0f, EBENE_STATION }, { 40.8f, EBENE_KELLER }, { 40.8f, EBENE_ERD }, { 40.8f, EBENE_CHIRURGIE } };
    const float breite = 3.2f;
    for (int schacht = 0; schacht < 2; schacht++) {
        float x0 = schacht == 0 ? 0.0f : 40.8f;
        const char* name = schacht == 0 ? "treppe_west" : "treppe_ost";
        for (int e = 0; e < EBENEN; e++) {
            int ri = plan.raumNamens(e, name);
            if (ri < 0) continue;
            MeshBuilder b;
            b.setMehrere(true);
            float y = bodenhoehe(e);
            b.setMaterial(MAT_CONCRETE_FLOOR);
            b.setColor(Vec4(0.80f, 0.80f, 0.78f, 1));
            bool voll = e == EBENE_KELLER || (schacht == 0 && e == EBENE_STATION);
            quader(b, Vec3(x0, y - 0.25f, voll ? 8.0f : 11.4f), Vec3(x0 + breite, y, 14.6f), true);
            bool auf = false;
            for (const Lauf& l : laeufe) if (l.x0 == x0 && l.von == e) auf = true;
            if (auf) {
                b.setColor(Vec4(0.72f, 0.72f, 0.70f, 1));
                for (int i = 0; i < 10; i++) {
                    float z1 = 11.4f - 0.24f * i, o = y + 0.2f * (i + 1);
                    quader(b, Vec3(x0 + 0.1f, o - 0.38f, z1 - 0.24f), Vec3(x0 + 1.55f, o, z1), true);
                    float z0 = 9.0f + 0.24f * i;
                    quader(b, Vec3(x0 + 1.65f, o + 2.0f - 0.38f, z0), Vec3(x0 + breite - 0.1f, o + 2.0f, z0 + 0.24f), true);
                }
                quader(b, Vec3(x0 + 0.1f, y + 1.75f, 8.1f), Vec3(x0 + breite - 0.1f, y + 2.0f, 9.0f), true);
                b.setMaterial(MAT_CONCRETE_WALL);
                b.setColor(Vec4(0.72f, 0.74f, 0.72f, 1));
                quader(b, Vec3(x0 + 1.55f, y, 9.0f), Vec3(x0 + 1.65f, y + GESCHOSS + (e == EBENE_STATION || (schacht == 1 && e == EBENE_CHIRURGIE) ? 1.05f : 0.0f), 11.4f), true);
                b.setMaterial(MAT_METAL_PAINTED);
                b.setColor(Vec4(0.55f, 0.16f, 0.12f, 1));
                for (int s = 0; s < 2; s++) {
                    float gx = s == 0 ? x0 + 1.52f : x0 + 1.68f;
                    Vec3 p0(gx, y + (s == 0 ? 0.9f : 4.9f), 11.4f), p1(gx, y + 2.9f, 9.0f);
                    for (int i = 0; i < 12; i++) {
                        Vec3 a = lerp(p0, p1, i / 12.0f), c = lerp(p0, p1, (i + 1) / 12.0f);
                        b.addBox((a + c) * 0.5f, Vec3(0.022f, std::fabs(c.y - a.y) * 0.5f + 0.02f, std::fabs(c.z - a.z) * 0.5f));
                    }
                }
            } else if (!voll) {
                b.setMaterial(MAT_METAL_PAINTED);
                b.setColor(Vec4(0.55f, 0.16f, 0.12f, 1));
                float links = x0 + 0.1f, rechts = x0 + 1.6f;
                quader(b, Vec3(links, y + 1.0f, 11.42f), Vec3(rechts, y + 1.05f, 11.47f), false);
                quader(b, Vec3(links, y + 0.5f, 11.43f), Vec3(rechts, y + 0.53f, 11.46f), false);
                for (float gx = links + 0.05f; gx < rechts; gx += 0.16f) quader(b, Vec3(gx, y, 11.435f), Vec3(gx + 0.02f, y + 1.0f, 11.455f), false);
                sperre(Vec3(links, y, 11.40f), Vec3(rechts, y + 1.1f, 11.48f));
            }
            bool deckel = (schacht == 0 && e == EBENE_PARK) || (schacht == 1 && e == EBENE_STATION);
            if (deckel) {
                b.setMaterial(MAT_CEILING_CONCRETE);
                b.setColor(WEISS);
                float d = y + (e == EBENE_PARK ? 3.0f : 3.75f);
                flaeche(b, Vec3(x0, d, 8), Vec3(x0 + breite, d, 8), Vec3(x0 + breite, d, 14.6f), Vec3(x0, d, 14.6f), Vec3(0, -1, 0));
            }
            auto teil = std::make_unique<Teilnetz>();
            b.build(teil->netz);
            teil->box = teil->netz.bounds();
            raumnetze[(size_t)ri]->box.expand(teil->box);
            scheiben.push_back(std::move(teil));
            treppennetz[(size_t)ri] = scheiben.back().get();
        }
    }
}

void Haus::deckBauen() {
    MeshBuilder b;
    b.setMehrere(true);
    float y = bodenhoehe(EBENE_PARK);
    b.setMaterial(MAT_CONCRETE_FLOOR);
    b.setColor(Vec4(0.62f, 0.62f, 0.62f, 1));
    struct R { float x0, z0, x1, z1; };
    const R felder[] = { { 0, 0, BREIT, 8 }, { 0, 14.6f, BREIT, TIEF }, { 3.2f, 8, 20.6f, 14.6f }, { 20.6f, 8, 23.4f, 13.5f }, { 23.4f, 8, BREIT, 14.6f } };
    for (const R& f : felder) quader(b, Vec3(f.x0, y - 0.25f, f.z0), Vec3(f.x1, y, f.z1), true);
    sperre(Vec3(20.6f, y - 0.25f, 13.5f), Vec3(23.4f, y, 16.1f));

    b.setMaterial(MAT_PLASTER);
    b.setColor(Vec4(0.92f, 0.90f, 0.80f, 1));
    for (int reihe = 0; reihe < 2; reihe++) {
        float za = reihe == 0 ? 0.5f : 17.2f, zb = reihe == 0 ? 6.8f : 23.5f;
        for (float x = 7.95f; x < 43.0f; x += 2.7f)
            flaeche(b, Vec3(x - 0.05f, y + 0.006f, za), Vec3(x + 0.05f, y + 0.006f, za), Vec3(x + 0.05f, y + 0.006f, zb), Vec3(x - 0.05f, y + 0.006f, zb), Vec3(0, 1, 0));
    }
    for (int i = 0; i < 4; i++) {
        float x = 10.0f + i * 9.0f, z = 9.4f;
        b.setColor(Vec4(0.95f, 0.80f, 0.30f, 1));
        flaeche(b, Vec3(x, y + 0.006f, z - 0.08f), Vec3(x + 1.6f, y + 0.006f, z - 0.08f), Vec3(x + 1.6f, y + 0.006f, z + 0.08f), Vec3(x, y + 0.006f, z + 0.08f), Vec3(0, 1, 0));
        b.addQuad(Vec3(x + 1.5f, y + 0.006f, z + 0.35f), Vec3(x + 2.2f, y + 0.006f, z), Vec3(x + 2.2f, y + 0.006f, z), Vec3(x + 1.5f, y + 0.006f, z - 0.35f), Vec3(0, 1, 0));
    }

    b.setMaterial(MAT_CONCRETE_WALL);
    b.setColor(Vec4(0.78f, 0.78f, 0.76f, 1));
    auto bruestung = [&](const Vec3& a, const Vec3& c) {
        quader(b, a, c, false);
        sperre(a, Vec3(c.x, y + 3.2f, c.z));
    };
    bruestung(Vec3(-0.25f, y, -0.25f), Vec3(BREIT + 0.25f, y + 1.1f, 0.0f));
    bruestung(Vec3(-0.25f, y, TIEF), Vec3(BREIT + 0.25f, y + 1.1f, TIEF + 0.25f));
    bruestung(Vec3(-0.25f, y, 0), Vec3(0, y + 1.1f, TIEF));
    bruestung(Vec3(BREIT, y, 0), Vec3(BREIT + 0.25f, y + 1.1f, 9.4f));
    bruestung(Vec3(BREIT, y, 14.6f), Vec3(BREIT + 0.25f, y + 1.1f, TIEF));
    sperre(Vec3(BREIT, y, 9.4f), Vec3(BREIT + 0.25f, y + 3.2f, 14.6f));

    for (int seite = 0; seite < 2; seite++) {
        for (float x = 0.0f; x <= BREIT + 0.1f; x += 8.8f) {
            float z = seite == 0 ? -0.12f : TIEF + 0.12f;
            quader(b, Vec3(x - 0.2f, y + 1.1f, z - 0.13f), Vec3(x + 0.2f, y + 3.1f, z + 0.13f), false);
        }
    }
    struct Kasten { const char* name; float x0, z0, x1, z1; };
    const Kasten kaesten[] = { { "treppe_west", 0, 8, 3.2f, 14.6f }, { "aufzug", 20.6f, 13.5f, 23.4f, 16.1f } };
    for (const Kasten& k : kaesten) {
        const Raum& r = plan.raeume[(size_t)plan.raumNamens(EBENE_PARK, k.name)];
        struct Kante { char w; Seite s; float a, b; };
        Kante kanten[4] = {
            { 'n', { Vec3(0, 0, k.z0), Vec3(1, 0, 0), Vec3(0, 0, -1) }, k.x0, k.x1 },
            { 's', { Vec3(0, 0, k.z1), Vec3(1, 0, 0), Vec3(0, 0, 1) }, k.x0, k.x1 },
            { 'w', { Vec3(k.x0, 0, 0), Vec3(0, 0, 1), Vec3(-1, 0, 0) }, k.z0, k.z1 },
            { 'o', { Vec3(k.x1, 0, 0), Vec3(0, 0, 1), Vec3(1, 0, 0) }, k.z0, k.z1 }
        };
        for (Kante& e : kanten) {
            std::vector<Loch> l;
            for (const Loch& o : r.loecher) if (o.wand == e.w) l.push_back(o);
            wandBauen(b, e.s, e.a, e.b, y, y + 3.1f, l, MAT_PLASTER, Vec4(0.80f, 0.80f, 0.76f, 1), MAT_PAINT_WALL, Vec4(0.78f, 0.62f, 0.22f, 1), 1.0f, 0.001f, 0.001f);
        }
    }
    b.build(deckNetz.netz);
    deckNetz.box = deckNetz.netz.bounds();

    MeshBuilder d;
    d.setMehrere(true);
    d.setMaterial(MAT_CEILING_CONCRETE);
    d.setColor(Vec4(0.80f, 0.80f, 0.78f, 1));
    quader(d, Vec3(-0.6f, y + 3.1f, -0.6f), Vec3(BREIT + 0.6f, y + 3.5f, TIEF + 0.6f), true);
    d.setMaterial(MAT_CONCRETE_WALL);
    for (float x = 6.0f; x < BREIT; x += 10.7f) quader(d, Vec3(x - 0.16f, y + 2.86f, 0.0f), Vec3(x + 0.16f, y + 3.1f, TIEF), false);
    d.build(dach.netz);
    dach.box = dach.netz.bounds();
}

void Haus::fassadeBauen() {
    MeshBuilder b, m;
    b.setMehrere(true);
    m.setMehrere(true);
    const float t = 0.25f;
    m.setMaterial(MAT_RUBBER);
    m.setColor(Vec4(0.02f, 0.02f, 0.025f, 1));
    struct Kante { char w; Seite s; float a, b; float dreh; };
    const Kante kanten[4] = {
        { 'n', { Vec3(0, 0, -t), Vec3(1, 0, 0), Vec3(0, 0, -1) }, -t, BREIT + t, 0.0f },
        { 's', { Vec3(0, 0, TIEF + t), Vec3(1, 0, 0), Vec3(0, 0, 1) }, -t, BREIT + t, PI },
        { 'w', { Vec3(-t, 0, 0), Vec3(0, 0, 1), Vec3(-1, 0, 0) }, -t, TIEF + t, HALF_PI },
        { 'o', { Vec3(BREIT + t, 0, 0), Vec3(0, 0, 1), Vec3(1, 0, 0) }, -t, TIEF + t, -HALF_PI }
    };
    for (const Kante& k : kanten) {
        for (int e = EBENE_ERD; e <= EBENE_STATION; e++) {
            std::vector<Loch> l;
            for (const AussenLoch& a : plan.aussen)
                if (a.ebene == e && a.loch.wand == k.w) l.push_back(a.loch);
            float y = bodenhoehe(e);
            wandBauen(b, k.s, k.a, k.b, y, y + GESCHOSS, l, MAT_PLASTER, Vec4(0.80f, 0.78f, 0.70f, 1), e == EBENE_ERD ? MAT_CONCRETE_WALL : MAT_PLASTER,
                      e == EBENE_ERD ? Vec4(0.62f, 0.62f, 0.60f, 1) : Vec4(0.72f, 0.70f, 0.62f, 1), 0.9f, 0.3f, 0.16f);
            for (const Loch& o : l) {
                if (o.tuer) continue;
                Fensterplatz f;
                f.ebene = e;
                f.wand = k.w;
                f.blind = o.blind;
                Vec3 p = k.s.bei((o.a + o.b) * 0.5f, y + o.unten, 0.19f);
                f.lage = Mat4::translate(p) * Mat4::rotateY(k.dreh);
                f.box = AABB(minv(k.s.bei(o.a, y + o.unten, 0), k.s.bei(o.b, y + o.oben, 0.4f)), maxv(k.s.bei(o.a, y + o.unten, 0), k.s.bei(o.b, y + o.oben, 0.4f)));
                f.saat = (float)fenster.size() + 1.0f;
                fenster.push_back(f);
                float hinten = o.blind ? 0.24f : 0.42f;
                flaeche(m, k.s.bei(o.a - 0.3f, y + o.unten - 0.3f, hinten), k.s.bei(o.b + 0.3f, y + o.unten - 0.3f, hinten),
                        k.s.bei(o.b + 0.3f, y + o.oben + 0.3f, hinten), k.s.bei(o.a - 0.3f, y + o.oben + 0.3f, hinten), k.s.n);
                b.setMaterial(MAT_CONCRETE_WALL);
                b.setColor(Vec4(0.66f, 0.66f, 0.64f, 1));
                Vec3 bankA = k.s.bei(o.a - 0.08f, y + o.unten - 0.09f, -0.09f), bankB = k.s.bei(o.b + 0.08f, y + o.unten, 0.05f);
                b.addBox((bankA + bankB) * 0.5f, absv(bankB - bankA) * 0.5f);
            }
            b.setMaterial(MAT_CONCRETE_WALL);
            b.setColor(Vec4(0.60f, 0.60f, 0.58f, 1));
            Vec3 g0 = k.s.bei(k.a - 0.1f, y + GESCHOSS - 0.32f, -0.10f), g1 = k.s.bei(k.b + 0.1f, y + GESCHOSS - 0.10f, 0.02f);
            b.addBox((g0 + g1) * 0.5f, absv(g1 - g0) * 0.5f);
        }
        for (float u = k.a + 0.3f; u <= k.b; u += (k.b - k.a - 0.6f) / 6.0f) {
            b.setMaterial(MAT_PLASTER);
            b.setColor(Vec4(0.66f, 0.64f, 0.57f, 1));
            bool frei = true;
            for (const AussenLoch& a : plan.aussen)
                if (a.loch.wand == k.w && u + 0.3f > a.loch.a && u - 0.3f < a.loch.b) frei = false;
            if (!frei) continue;
            Vec3 p = k.s.bei(u - 0.2f, 0, -0.09f), q = k.s.bei(u + 0.2f, 12.0f, 0.02f);
            b.addBox((p + q) * 0.5f, absv(q - p) * 0.5f);
        }
    }
    b.build(fassade.netz);
    fassade.box = fassade.netz.bounds();
    m.build(dunkel.netz);
    dunkel.box = dunkel.netz.bounds();
}

void Haus::turmBauen() {
    MeshBuilder b;
    b.setMehrere(true);
    const float cx = 53.0f, cz = 6.0f, ri = 3.6f, ra = 8.4f;
    const int N = 40, RUNDEN = 3;
    auto punkt = [&](float w, float r, float y) { return Vec3(cx + std::cos(w) * r, y, cz + std::sin(w) * r); };
    for (int i = 0; i < N * RUNDEN; i++) {
        float t0 = (float)i / N, t1 = (float)(i + 1) / N;
        float w0 = HALF_PI - t0 * TAU, w1 = HALF_PI - t1 * TAU;
        float y0 = 12.0f - t0 * 4.0f, y1 = 12.0f - t1 * 4.0f;
        if (i >= N * RUNDEN - 1) y1 = 0.02f;
        Vec3 a = punkt(w0, ri, y0), c = punkt(w0, ra, y0), d = punkt(w1, ra, y1), e = punkt(w1, ri, y1);
        b.setMaterial(MAT_CONCRETE_FLOOR);
        b.setColor(Vec4(0.62f, 0.62f, 0.62f, 1));
        flaeche(b, a, c, d, e, Vec3(0, 1, 0));
        b.setMaterial(MAT_CONCRETE_WALL);
        b.setColor(Vec4(0.78f, 0.76f, 0.70f, 1));
        Vec3 dick(0, 0.3f, 0), hoch(0, 1.0f, 0);
        flaeche(b, a - dick, c - dick, d - dick, e - dick, Vec3(0, -1, 0));
        Vec3 na = normalize(Vec3(std::cos((w0 + w1) * 0.5f), 0, std::sin((w0 + w1) * 0.5f)));
        bool offen = i < 3 || i >= N * RUNDEN - 5;
        Vec3 h = offen ? Vec3(0, 0, 0) : hoch;
        flaeche(b, c - dick, d - dick, d + h, c + h, na);
        flaeche(b, a - dick, e - dick, e + hoch, a + hoch, -na);
        if (!offen) {
            Vec3 in = na * -0.18f;
            flaeche(b, c + in, d + in, d + in + h, c + in + h, -na);
            flaeche(b, c + h, d + h, d + in + h, c + in + h, Vec3(0, 1, 0));
        }
    }
    b.setMaterial(MAT_CONCRETE_WALL);
    b.setColor(Vec4(0.70f, 0.69f, 0.64f, 1));
    for (int i = 0; i < 10; i++) {
        float w = i * TAU / 10.0f + 0.2f;
        Vec3 p = punkt(w, ra - 0.1f, 0);
        if (p.z > 10.0f && p.x < 60.0f) continue;
        b.addCylinder(p, 0.24f, 14.6f, 12, false);
    }
    b.addCylinder(Vec3(cx, 0, cz), 1.5f, 15.5f, 24, true);
    b.addCylinder(Vec3(cx, 14.6f, cz), ra + 0.5f, 0.4f, 48, true);
    quader(b, Vec3(BREIT + 0.25f, 11.7f, 9.4f), Vec3(cx, 12.0f, 14.6f), false);
    quader(b, Vec3(BREIT + 0.25f, 12.0f, 9.2f), Vec3(cx - 5.4f, 13.0f, 9.4f), false);
    quader(b, Vec3(BREIT + 0.25f, 12.0f, 14.5f), Vec3(cx, 13.0f, 14.7f), false);
    b.build(turm.netz);
    turm.box = turm.netz.bounds();
}

void Haus::gelaendeBauen() {
    MeshBuilder b;
    b.setMehrere(true);
    b.setMaterial(MAT_MODELL_STEIN);
    b.setColor(Vec4(0.10f, 0.125f, 0.075f, 1));
    flaeche(b, Vec3(-160, -0.02f, -160), Vec3(204, -0.02f, -160), Vec3(204, -0.02f, 180), Vec3(-160, -0.02f, 180), Vec3(0, 1, 0));
    b.setMaterial(MAT_CONCRETE_FLOOR);
    b.setColor(Vec4(0.30f, 0.30f, 0.32f, 1));
    auto platte = [&](float x0, float z0, float x1, float z1, float y) {
        flaeche(b, Vec3(x0, y, z0), Vec3(x1, y, z0), Vec3(x1, y, z1), Vec3(x0, y, z1), Vec3(0, 1, 0));
    };
    platte(-160, 52, 204, 60, 0.01f);
    platte(5, 24.2f, 19, 52, 0.012f);
    platte(-6, 27, 72, 34, 0.014f);
    platte(66, 9.2f, 72, 34, 0.016f);
    platte(53, 9.2f, 72, 14.8f, 0.018f);
    platte(24, 34, 58, 44, 0.013f);
    b.setMaterial(MAT_PLASTER);
    b.setColor(Vec4(0.85f, 0.84f, 0.78f, 1));
    for (float x = -150; x < 200; x += 6) platte(x, 55.9f, x + 3, 56.1f, 0.02f);
    for (float x = 24; x <= 58.1f; x += 3.4f) platte(x - 0.06f, 38.5f, x + 0.06f, 44, 0.02f);
    b.setMaterial(MAT_CONCRETE_WALL);
    b.setColor(Vec4(0.55f, 0.55f, 0.53f, 1));
    quader(b, Vec3(-0.9f, -0.05f, -0.9f), Vec3(BREIT + 0.9f, 0.10f, TIEF + 0.9f), false);
    b.build(gelaende.netz);
    gelaende.box = gelaende.netz.bounds();
}

bool Haus::bauen() {
    if (gebaut) return true;
    if (!plan.laden("modelle/krankenhaus.txt")) return false;
    if (!buch.load("modelle/echo.fwm")) return false;
    welt.clear();
    treppennetz.assign(plan.raeume.size(), nullptr);
    for (size_t i = 0; i < plan.raeume.size(); i++) raumBauen(i);
    treppenBauen();
    deckBauen();
    fassadeBauen();
    turmBauen();
    gelaendeBauen();

    for (const DingPlan& d : plan.dinge) {
        DingStand s;
        s.netz = modell(d.name);
        if (!s.netz) return false;
        s.lage = Mat4::translate(d.ort) * Mat4::rotateY(d.dreh);
        s.box = s.netz->bounds().transformed(s.lage);
        s.raum = plan.raumBei(d.ebene, d.ort.x, d.ort.z);
        s.mass = length(s.netz->bounds().size());
        if (d.fest) {
            AABB k = s.netz->bounds();
            if (d.name == "infusion") { k.mn.x = k.mn.z = -0.15f; k.mx.x = k.mx.z = 0.15f; }
            if (d.name == "altar") k.mx.y = 1.1f;
            if (d.name == "waschbecken") { k.mn.y = 0.0f; k.mx.y = 0.95f; }
            if (d.name == "auto_kombi" || d.name == "auto_limousine") { k.mn.z = -2.2f; k.mx.z = 2.15f; k.mn.x = -0.92f; k.mx.x = 0.92f; }
            Collider c;
            Vec3 m = k.center();
            c.center = s.lage.mulPoint(m);
            c.half = k.extents();
            c.yaw = d.dreh;
            c.flags = COL_PROP | (k.mx.y > 1.5f ? COL_BLOCKS_SIGHT : 0);
            s.kollision = welt.addCollider(c);
        }
        dinge.push_back(s);
    }
    int statisch = welt.colliderCount();
    (void)statisch;
    raster();

    for (size_t i = 0; i < plan.tueren.size(); i++) {
        const TuerPlan& p = plan.tueren[i];
        TuerStand t;
        float y = bodenhoehe(p.ebene);
        Vec3 n = p.laengsX ? Vec3(0, 0, 1) : Vec3(1, 0, 0);
        t.mitte = Vec3(p.x, y, p.z);
        Vec3 a = t.mitte - n * 0.35f, c = t.mitte + n * 0.35f;
        t.raumA = plan.raumBei(p.ebene, a.x, a.z);
        t.raumB = plan.raumBei(p.ebene, c.x, c.z);
        t.gesperrt = p.schloss != "-";
        Vec3 h = p.laengsX ? Vec3(p.breit * 0.5f, p.hoch * 0.5f, 0.12f) : Vec3(0.12f, p.hoch * 0.5f, p.breit * 0.5f);
        t.rahmen = AABB::fromCenter(t.mitte + Vec3(0, p.hoch * 0.5f, 0), h);
        if (p.art != "offen") {
            Collider k;
            k.center = t.mitte + Vec3(0, p.hoch * 0.5f, 0);
            k.half = Vec3(p.breit * 0.5f, p.hoch * 0.5f, p.art == "eingang" ? 0.12f : 0.06f);
            k.yaw = p.laengsX ? 0.0f : HALF_PI;
            k.flags = COL_DOOR | (p.art == "gitter" ? 0 : COL_BLOCKS_SIGHT);
            t.kollision = welt.addCollider(k);
        }
        tueren.push_back(t);
    }
    for (size_t i = 0; i < plan.lampen.size(); i++) {
        LampenStand l;
        const LampePlan& p = plan.lampen[i];
        l.raum = plan.raumBei(p.ebene, p.ort.x, p.ort.z);
        l.saat = (float)i * 3.17f + 1.0f;
        l.hell = 0.0f;
        lampen.push_back(l);
    }
    welt.rebuildGrid();
    gesehen.assign(plan.raeume.size(), 0);
    gebaut = true;
    LOG_INFO("Klinik gebaut: %d Raeume, %d Tueren, %d Dinge, %d Lampen, %d Fenster, %d Koerper",
             (int)plan.raeume.size(), (int)tueren.size(), (int)dinge.size(), (int)lampen.size(), (int)fenster.size(), welt.colliderCount());
    return true;
}

void Haus::aufloesen() {
    raumnetze.clear();
    scheiben.clear();
    modelle.clear();
    deckNetz.netz.destroy();
    fassade.netz.destroy();
    gelaende.netz.destroy();
    turm.netz.destroy();
    dunkel.netz.destroy();
    dach.netz.destroy();
    buch.clear();
    tueren.clear();
    lampen.clear();
    dinge.clear();
    fenster.clear();
    welt.clear();
    gebaut = false;
}

void Haus::zuruecksetzen() {
    for (size_t i = 0; i < tueren.size(); i++) {
        TuerStand& t = tueren[i];
        t.auf = t.ziel = 0.0f;
        t.ruettel = 0.0f;
        t.gesperrt = plan.tueren[i].schloss != "-";
        if (t.kollision >= 0) welt.setEnabled(t.kollision, true);
    }
    for (LampenStand& l : lampen) { l.sperre = 0.0f; l.tot = false; l.hell = 0.0f; }
    for (DingStand& d : dinge) d.da = true;
}

void Haus::raster() {
    const float r = 0.33f;
    for (int e = 0; e < EBENEN; e++) {
        gitter[e].assign((size_t)(GX * GZ), 1);
        float y = bodenhoehe(e);
        for (int i = 0; i < welt.colliderCount(); i++) {
            const Collider* c = welt.collider(i);
            AABB w = c->worldBounds();
            if (w.mn.y > y + 1.6f || w.mx.y < y + 0.3f) continue;
            int x0 = clampi((int)((w.mn.x - r) / ZELLE), 0, GX - 1), x1 = clampi((int)((w.mx.x + r) / ZELLE), 0, GX - 1);
            int z0 = clampi((int)((w.mn.z - r) / ZELLE), 0, GZ - 1), z1 = clampi((int)((w.mx.z + r) / ZELLE), 0, GZ - 1);
            for (int z = z0; z <= z1; z++)
                for (int x = x0; x <= x1; x++) {
                    Vec3 p((x + 0.5f) * ZELLE, clampf(y + 0.9f, w.mn.y, w.mx.y), (z + 0.5f) * ZELLE);
                    Vec3 q = c->closestPoint(p);
                    float dx = q.x - p.x, dz = q.z - p.z;
                    if (dx * dx + dz * dz < r * r) gitter[e][(size_t)(z * GX + x)] = 0;
                }
        }
        for (const Raum& raum : plan.raeume) {
            if (raum.ebene != e || !raum.treppe() || (e == EBENE_STATION && raum.x0 < 1.0f) || e == EBENE_KELLER) continue;
            for (int z = 0; z < GZ; z++)
                for (int x = 0; x < GX; x++) {
                    float wx = (x + 0.5f) * ZELLE, wz = (z + 0.5f) * ZELLE;
                    if (raum.enthaelt(wx, wz) && wz < 11.7f) gitter[e][(size_t)(z * GX + x)] = 0;
                }
        }
    }
}

bool Haus::frei(int ebene, float x, float z) const {
    int gx = (int)(x / ZELLE), gz = (int)(z / ZELLE);
    if (gx < 0 || gz < 0 || gx >= GX || gz >= GZ || ebene < 0 || ebene >= EBENEN) return false;
    return gitter[ebene][(size_t)(gz * GX + gx)] != 0;
}

Vec3 Haus::freierPlatz(const Vec3& p) const {
    int e = ebeneBei(p.y);
    if (frei(e, p.x, p.z)) return p;
    float best = 1e9f;
    Vec3 aus = p;
    int gx = (int)(p.x / ZELLE), gz = (int)(p.z / ZELLE);
    for (int z = std::max(gz - 7, 0); z <= std::min(gz + 7, GZ - 1); z++)
        for (int x = std::max(gx - 7, 0); x <= std::min(gx + 7, GX - 1); x++) {
            if (!gitter[e][(size_t)(z * GX + x)]) continue;
            Vec3 q((x + 0.5f) * ZELLE, p.y, (z + 0.5f) * ZELLE);
            float d = distanceSq(p, q) + (raumBei(q) == raumBei(p) ? 0.0f : 6.0f);
            if (d < best) { best = d; aus = q; }
        }
    return aus;
}

bool Haus::weg(const Vec3& von, const Vec3& nach, std::vector<Vec3>& aus) const {
    aus.clear();
    int e = ebeneBei(von.y);
    if (ebeneBei(nach.y) != e) return false;
    Vec3 a = freierPlatz(von), b = freierPlatz(nach);
    if (!frei(e, a.x, a.z) || !frei(e, b.x, b.z)) return false;
    int s = (int)(a.z / ZELLE) * GX + (int)(a.x / ZELLE), z = (int)(b.z / ZELLE) * GX + (int)(b.x / ZELLE);
    std::vector<float> kosten((size_t)(GX * GZ), 1e9f);
    std::vector<int> her((size_t)(GX * GZ), -1);
    std::vector<unsigned char> zu((size_t)(GX * GZ), 0);
    for (size_t i = 0; i < tueren.size(); i++) {
        const TuerPlan& t = plan.tueren[i];
        if (t.ebene != e || !tueren[i].gesperrt) continue;
        AABB k = tueren[i].rahmen;
        k.grow(0.1f);
        for (int gz = (int)(k.mn.z / ZELLE); gz <= (int)(k.mx.z / ZELLE); gz++)
            for (int gx = (int)(k.mn.x / ZELLE); gx <= (int)(k.mx.x / ZELLE); gx++)
                if (gx >= 0 && gz >= 0 && gx < GX && gz < GZ) zu[(size_t)(gz * GX + gx)] = 1;
    }
    typedef std::pair<float, int> P;
    std::priority_queue<P, std::vector<P>, std::greater<P>> q;
    auto schaetzung = [&](int i) { float dx = (float)(i % GX - z % GX), dz = (float)(i / GX - z / GX); return std::sqrt(dx * dx + dz * dz); };
    kosten[(size_t)s] = 0;
    q.push({ schaetzung(s), s });
    while (!q.empty()) {
        int i = q.top().second;
        q.pop();
        if (i == z) break;
        int x = i % GX, y = i / GX;
        for (int d = 0; d < 8; d++) {
            static const int DX[8] = { 1, -1, 0, 0, 1, 1, -1, -1 }, DZ[8] = { 0, 0, 1, -1, 1, -1, 1, -1 };
            int nx = x + DX[d], nz = y + DZ[d];
            if (nx < 0 || nz < 0 || nx >= GX || nz >= GZ) continue;
            int n = nz * GX + nx;
            if (!gitter[e][(size_t)n] || zu[(size_t)n]) continue;
            if (d >= 4 && (!gitter[e][(size_t)(y * GX + nx)] || !gitter[e][(size_t)(nz * GX + x)])) continue;
            float k = kosten[(size_t)i] + (d < 4 ? 1.0f : 1.414f);
            if (k < kosten[(size_t)n]) {
                kosten[(size_t)n] = k;
                her[(size_t)n] = i;
                q.push({ k + schaetzung(n), n });
            }
        }
    }
    if (kosten[(size_t)z] > 1e8f) return false;
    std::vector<Vec3> roh;
    for (int i = z; i >= 0; i = her[(size_t)i]) {
        roh.push_back(Vec3((i % GX + 0.5f) * ZELLE, von.y, (i / GX + 0.5f) * ZELLE));
        if (i == s) break;
    }
    std::reverse(roh.begin(), roh.end());
    auto gerade = [&](const Vec3& p, const Vec3& r) {
        float l = length(r - p);
        int n = (int)(l / 0.15f) + 1;
        for (int i = 0; i <= n; i++) {
            Vec3 m = lerp(p, r, (float)i / n);
            if (!frei(e, m.x, m.z)) return false;
            int g = (int)(m.z / ZELLE) * GX + (int)(m.x / ZELLE);
            if (zu[(size_t)g]) return false;
        }
        return true;
    };
    size_t i = 0;
    while (i < roh.size()) {
        size_t j = std::min(i + 30, roh.size() - 1);
        while (j > i + 1 && !gerade(roh[i], roh[j])) j--;
        if (j == i) break;
        aus.push_back(roh[j]);
        i = j;
    }
    if (aus.empty()) aus.push_back(b);
    return true;
}

Mat4 Haus::tuerlage(int i) const {
    const TuerPlan& p = plan.tueren[(size_t)i];
    return Mat4::translate(tueren[(size_t)i].mitte) * Mat4::rotateY(p.laengsX ? 0.0f : HALF_PI);
}

bool Haus::durchlaessig(int i) const {
    const std::string& a = plan.tueren[(size_t)i].art;
    return tueren[(size_t)i].auf > 0.02f || a == "offen" || a == "gitter";
}

void Haus::tuerBewegen(int i, bool auf, const Vec3& von) {
    TuerStand& t = tueren[(size_t)i];
    const TuerPlan& p = plan.tueren[(size_t)i];
    if (auf && t.ziel < 0.5f) {
        float d = p.laengsX ? von.z - t.mitte.z : von.x - t.mitte.x;
        t.richtung = d >= 0 ? 1.0f : -1.0f;
    }
    t.ziel = auf ? 1.0f : 0.0f;
}

void Haus::lampeAus(int i, float dauer) { lampen[(size_t)i].sperre = std::max(lampen[(size_t)i].sperre, dauer); }

void Haus::lichtAus(int raum, float dauer) {
    for (size_t i = 0; i < lampen.size(); i++)
        if (lampen[i].raum == raum) lampeAus((int)i, dauer);
}

void Haus::aktualisieren(float dt, float zeit) {
    for (size_t i = 0; i < tueren.size(); i++) {
        TuerStand& t = tueren[i];
        const std::string& art = plan.tueren[i].art;
        float tempo = art == "aufzug" ? 0.85f : art == "metall" ? 1.5f : 1.9f;
        t.auf = moveTowards(t.auf, t.ziel, dt * tempo);
        t.ruettel = std::max(0.0f, t.ruettel - dt * 2.5f);
        if (t.kollision >= 0) {
            bool zu = art == "aufzug" ? t.auf < 0.80f : t.auf < 0.45f;
            Collider* c = welt.collider(t.kollision);
            if (c->enabled != zu) welt.setEnabled(t.kollision, zu);
        }
    }
    for (LampenStand& l : lampen) l.sperre = std::max(0.0f, l.sperre - dt);
}

void Haus::sichtRechnen(const CameraData& kam, const Vec3& auge) {
    std::fill(gesehen.begin(), gesehen.end(), 0);
    int start = raumBei(auge);
    if (start < 0) return;
    struct K { int raum, tiefe; };
    std::vector<K> q;
    q.push_back({ start, 0 });
    gesehen[(size_t)start] = 1;
    for (size_t k = 0; k < q.size(); k++) {
        K n = q[k];
        if (n.tiefe >= 5) continue;
        auto weiter = [&](int raum) {
            if (raum < 0 || gesehen[(size_t)raum]) return;
            gesehen[(size_t)raum] = 1;
            q.push_back({ raum, n.tiefe + 1 });
        };
        for (size_t i = 0; i < tueren.size(); i++) {
            const TuerStand& t = tueren[i];
            if (t.raumA != n.raum && t.raumB != n.raum) continue;
            if (!durchlaessig((int)i)) continue;
            AABB box = t.rahmen;
            box.grow(0.15f);
            if (n.tiefe > 0 || !box.contains(auge)) if (!kam.frustum.testAABB(box)) continue;
            weiter(t.raumA == n.raum ? t.raumB : t.raumA);
        }
        const Raum& r = plan.raeume[(size_t)n.raum];
        if (r.treppe()) {
            bool west = r.x0 < 1.0f;
            auto verbunden = [&](int unten) { return west ? unten != EBENE_CHIRURGIE : unten <= EBENE_CHIRURGIE; };
            if (r.ebene > 0 && verbunden(r.ebene - 1)) weiter(plan.raumNamens(r.ebene - 1, r.name));
            if (r.ebene < EBENE_PARK && verbunden(r.ebene)) weiter(plan.raumNamens(r.ebene + 1, r.name));
        }
    }
}

void Haus::zeichnenInnen(Renderer& r, const CameraData& kam, const Vec3& auge, float zeit, const Umgebung& u) {
    sichtRechnen(kam, auge);
    for (size_t i = 0; i < plan.raeume.size(); i++) {
        if (!gesehen[i]) continue;
        const Raum& raum = plan.raeume[i];
        if (raum.name == "deck") {
            zeichne(r, &deckNetz.netz, Mat4(), true);
            zeichne(r, &dach.netz, Mat4(), true);
            continue;
        }
        zeichne(r, &raumnetze[i]->netz, Mat4(), true);
        if (treppennetz[i]) zeichne(r, &treppennetz[i]->netz, Mat4(), true);
    }
    for (DingStand& d : dinge) {
        if (!d.da || d.raum < 0 || !gesehen[(size_t)d.raum]) continue;
        float ab = std::sqrt(d.box.distSq(auge));
        if (ab > 14.0f * d.mass + 8.0f) continue;
        zeichne(r, d.netz, d.lage, ab < 13.0f);
    }
    const Mesh* glas = modell("fenster");
    for (const Fensterplatz& f : fenster) {
        if (f.blind) continue;
        Vec3 p = f.lage.origin();
        Vec3 innen = f.lage.mulDir(Vec3(0, 0, 1));
        int raum = plan.raumBei(f.ebene, clampf(p.x + innen.x * 0.6f, 0.01f, BREIT - 0.01f), clampf(p.z + innen.z * 0.6f, 0.01f, TIEF - 0.01f));
        if (raum < 0 || !gesehen[(size_t)raum]) continue;
        zeichne(r, glas, f.lage, false);
    }

    for (size_t i = 0; i < tueren.size(); i++) {
        const TuerStand& t = tueren[i];
        const TuerPlan& p = plan.tueren[i];
        bool a = t.raumA >= 0 && gesehen[(size_t)t.raumA], b = t.raumB >= 0 && gesehen[(size_t)t.raumB];
        if ((!a && !b) || p.art == "offen") continue;
        Mat4 m = tuerlage((int)i);
        float w = smoothstepf(0.0f, 1.0f, t.auf) * 1.75f * t.richtung + std::sin(zeit * 70.0f) * 0.012f * t.ruettel;
        if (p.art == "aufzug") {
            zeichne(r, modell("rahmen_aufzug"), m);
            float s = smoothstepf(0.0f, 1.0f, t.auf) * 0.72f;
            zeichne(r, modell("blatt_aufzug"), m * Mat4::translate(Vec3(-0.755f - s, 0, 0)));
            zeichne(r, modell("blatt_aufzug"), m * Mat4::translate(Vec3(0.755f + s, 0, 0)) * Mat4::rotateY(PI));
        } else if (p.art == "schwing") {
            zeichne(r, modell("rahmen_breit"), m);
            zeichne(r, modell("blatt_schwing"), m * Mat4::translate(Vec3(-0.9f, 0, 0)) * Mat4::rotateY(w));
            zeichne(r, modell("blatt_schwing"), m * Mat4::translate(Vec3(0.9f, 0, 0)) * Mat4::rotateY(PI - w));
        } else if (p.art == "eingang") {
            zeichne(r, modell("rahmen_eingang"), m);
            zeichne(r, modell("blatt_eingang"), m * Mat4::translate(Vec3(-1.79f, 0, 0)));
            zeichne(r, modell("blatt_eingang"), m * Mat4::translate(Vec3(1.79f, 0, 0)) * Mat4::rotateY(PI));
        } else {
            zeichne(r, modell("rahmen_schmal"), m);
            zeichne(r, modell("blatt_" + p.art), m * Mat4::translate(Vec3(-0.545f, 0, 0)) * Mat4::rotateY(w));
        }
    }

    struct L { float d; int i; };
    std::vector<L> nah;
    for (size_t i = 0; i < lampen.size(); i++) {
        LampenStand& l = lampen[i];
        if (l.raum < 0 || !gesehen[(size_t)l.raum]) continue;
        nah.push_back({ distance(plan.lampen[i].ort, auge), (int)i });
    }
    std::sort(nah.begin(), nah.end(), [](const L& a, const L& b) { return a.d < b.d; });
    int zahl = 0;
    for (const L& n : nah) {
        LampenStand& l = lampen[(size_t)n.i];
        const LampePlan& p = plan.lampen[(size_t)n.i];
        bool roehre = p.art == "roehre";
        float k = p.kraft;
        if (p.ebene == EBENE_PARK) k *= u.deckLicht;
        else if (u.strom) k = std::max(k, 0.55f + 0.3f * zufall(l.saat));
        float fl = p.flackern;
        if (u.strom && p.ebene != EBENE_PARK) fl *= 0.5f;
        if (fl > 0.01f) {
            float a = std::sin(zeit * (7.0f + l.saat) + l.saat) + std::sin(zeit * 23.0f + l.saat * 2.0f) + std::sin(zeit * 2.3f + l.saat * 5.0f);
            if (a > 1.7f - fl * 2.2f) k *= 0.12f + 0.5f * zufall(std::floor(zeit * 24.0f) + l.saat);
        }
        if (l.sperre > 0.0f || l.tot) k = 0.0f;
        else k *= 1.0f;
        l.hell = expDamp(l.hell, k, 26.0f, 1.0f / 60.0f);
        Vec3 farbe = lampenfarbe(p.farbe);
        if (u.alarm && p.ebene != EBENE_PARK) farbe = lerp(farbe, Vec3(1.0f, 0.10f, 0.06f), 0.85f);
        if (n.d < 26.0f) {
            Mat4 m = Mat4::translate(p.ort);
            if (roehre) {
                if (p.ebene != EBENE_PARK && !gangLaengs(p.ebene, p.ort)) m = m * Mat4::rotateY(HALF_PI);
                zeichne(r, modell("lampe_roehre"), m * Mat4::translate(Vec3(0, 0.05f, 0)), false);
            } else {
                float w = p.ort.x < 2.0f ? HALF_PI : 0.0f;
                m = m * Mat4::rotateY(w);
                zeichne(r, modell("lampe_wand"), m, false);
            }
            float g = l.hell * 1.5f + 0.02f;
            zeichne(r, modell(roehre ? "lampe_glut" : "lampe_wand_glut"), m, false, Vec4(farbe.x * g, farbe.y * g, farbe.z * g, 1));
        }
        if (l.hell > 0.02f && zahl < 18 && n.d < 24.0f) {
            RenderLight q;
            q.position = p.ort - Vec3(0, roehre ? 0.10f : 0.0f, 0);
            q.direction = Vec3(0, -1, 0);
            q.color = farbe;
            q.intensity = l.hell * (roehre ? 30.0f : 9.0f);
            q.range = roehre ? 12.0f : 6.0f;
            q.spot = roehre;
            q.innerAngle = 0.55f;
            q.outerAngle = 1.32f;
            q.castShadows = roehre && zahl < 5;
            q.volumetric = 0.5f;
            q.priority = 100.0f - n.d;
            r.submitLight(q);
            zahl++;
        }
    }

    for (size_t i = 0; i < tueren.size(); i++) {
        const TuerPlan& p = plan.tueren[i];
        if (p.art != "metall" || p.laengsX || p.ebene == EBENE_PARK) continue;
        int gang = plan.raumNamens(p.ebene, "gang");
        if (gang < 0 || !gesehen[(size_t)gang]) continue;
        bool west = p.x < 10.0f;
        Vec3 o(p.x + (west ? 0.16f : -0.16f), bodenhoehe(p.ebene) + 2.45f, p.z);
        zeichne(r, modell("exit_schild"), Mat4::translate(o) * Mat4::rotateY(HALF_PI), false, Vec4(1.2f, 1.2f, 1.2f, 1));
        RenderLight q;
        q.position = o + Vec3(west ? 0.35f : -0.35f, -0.1f, 0);
        q.color = Vec3(0.25f, 1.0f, 0.45f);
        q.intensity = 0.55f;
        q.range = 3.6f;
        q.volumetric = 0.2f;
        r.submitLight(q);
    }
}

bool Haus::gangLaengs(int ebene, const Vec3& p) const {
    int i = plan.raumBei(ebene, p.x, p.z);
    if (i < 0) return true;
    const Raum& r = plan.raeume[(size_t)i];
    return r.z1 - r.z0 >= r.x1 - r.x0;
}

void Haus::zeichnenAussen(Renderer& r, float zeit, const Umgebung& u, bool startbild) {
    zeichne(r, &gelaende.netz, Mat4(), false);
    zeichne(r, &turm.netz, Mat4(), true);
    zeichne(r, &fassade.netz, Mat4(), true);
    float y = bodenhoehe(EBENE_PARK);
    float dachY = y + 3.5f;
    if (startbild) {
        zeichne(r, &deckNetz.netz, Mat4(), true);
        zeichne(r, &dach.netz, Mat4(), true);
        zeichne(r, &dunkel.netz, Mat4(), false);
        for (DingStand& d : dinge)
            if (d.raum >= 0 && plan.raeume[(size_t)d.raum].ebene == EBENE_PARK) zeichne(r, d.netz, d.lage, false);
        for (size_t i = 0; i < plan.lampen.size(); i++) {
            const LampePlan& p = plan.lampen[i];
            if (p.ebene != EBENE_PARK) continue;
            float k = p.kraft * (p.flackern > 0.0f && std::sin(zeit * 9.0f) + std::sin(zeit * 31.0f) > 0.9f ? 0.1f : 1.0f);
            RenderLight q;
            q.position = p.ort - Vec3(0, 0.1f, 0);
            q.color = lampenfarbe(p.farbe);
            q.intensity = k * 26.0f;
            q.range = 14.0f;
            q.volumetric = 0.8f;
            r.submitLight(q);
            zeichne(r, modell(p.art == "roehre" ? "lampe_glut" : "lampe_wand_glut"), Mat4::translate(p.ort), false, Vec4(q.color.x * k * 1.6f, q.color.y * k * 1.6f, q.color.z * k * 1.6f, 1));
        }
    }
    const Mesh* rahmen = modell("fenster");
    const Mesh* schein = modell("fenster_licht");
    for (const Fensterplatz& f : fenster) {
        zeichne(r, rahmen, f.lage, false);
        if (!startbild) continue;
        float k = f.licht;
        if (k <= 0.01f) continue;
        Vec3 c = lerp(Vec3(1.0f, 0.72f, 0.38f), Vec3(0.55f, 0.95f, 0.85f), zufall(f.saat * 1.9f) > 0.6f ? 1.0f : 0.0f) * k;
        zeichne(r, schein, f.lage * Mat4::translate(Vec3(0, 0, 0.13f)), false, Vec4(c.x, c.y, c.z, 1));
        if (f.wand != 's') continue;
        RenderLight q;
        q.position = f.lage.mulPoint(Vec3(0, 0.8f, -0.9f));
        q.color = c;
        q.intensity = 1.6f;
        q.range = 5.0f;
        q.volumetric = 0.5f;
        r.submitLight(q);
    }
    float e1 = 1.0f, e2 = std::sin(zeit * 1.7f) + std::sin(zeit * 13.0f) * 0.7f + std::sin(zeit * 41.0f) * 0.5f > 1.1f ? 0.15f : 1.0f;
    zeichne(r, modell("schild_a"), Mat4::translate(Vec3(17.0f, dachY + 0.1f, TIEF - 0.2f)) * Mat4::scale(Vec3(1.45f, 1.45f, 1.45f)), true, Vec4(1.5f * e1, 0.18f * e1, 0.12f * e1, 1));
    zeichne(r, modell("schild_b"), Mat4::translate(Vec3(27.6f, dachY + 0.1f, TIEF - 0.2f)) * Mat4::scale(Vec3(1.45f, 1.45f, 1.45f)), true, Vec4(1.5f * e2, 0.18f * e2, 0.12f * e2, 1));
    for (int i = 0; i < 2; i++) {
        RenderLight q;
        q.position = Vec3(i == 0 ? 17.0f : 27.6f, dachY + 0.9f, TIEF + 1.2f);
        q.color = Vec3(1.0f, 0.12f, 0.07f);
        q.intensity = (i == 0 ? e1 : e2) * 7.0f;
        q.range = 12.0f;
        q.volumetric = 1.0f;
        r.submitLight(q);
    }
    if (startbild) {
        zeichne(r, modell("lueftung"), Mat4::translate(Vec3(9, dachY, 8)));
        zeichne(r, modell("lueftung"), Mat4::translate(Vec3(33, dachY, 14)) * Mat4::rotateY(0.6f));
        zeichne(r, modell("antenne"), Mat4::translate(Vec3(38, dachY, 9)));
        RenderLight q;
        q.position = Vec3(38, dachY + 10.4f, 9);
        q.color = Vec3(1, 0.1f, 0.06f);
        q.intensity = std::fmod(zeit, 2.0f) < 0.25f ? 14.0f : 0.0f;
        q.range = 14.0f;
        r.submitLight(q);
    }
    zeichne(r, modell("vordach"), Mat4::translate(Vec3(12.0f, 0.02f, TIEF + 0.25f)));
    zeichne(r, modell("rahmen_eingang"), Mat4::translate(Vec3(12.0f, 0, TIEF + 0.05f)));
    zeichne(r, modell("blatt_eingang"), Mat4::translate(Vec3(10.21f, 0, TIEF + 0.05f)));
    zeichne(r, modell("blatt_eingang"), Mat4::translate(Vec3(13.79f, 0, TIEF + 0.05f)) * Mat4::rotateY(PI));
    zeichne(r, modell("krankenwagen"), Mat4::translate(Vec3(19.8f, 0.02f, 30.2f)) * Mat4::rotateY(1.42f));
    zeichne(r, modell("auto_limousine"), Mat4::translate(Vec3(33.8f, 0.02f, 41.0f)) * Mat4::rotateY(PI));
    zeichne(r, modell("auto_transporter"), Mat4::translate(Vec3(47.4f, 0.02f, 41.2f)) * Mat4::rotateY(PI + 0.03f));
    zeichne(r, modell("muellcontainer"), Mat4::translate(Vec3(36.0f, 0.02f, 25.4f)));
    zeichne(r, modell("muellcontainer"), Mat4::translate(Vec3(37.8f, 0.02f, 25.5f)) * Mat4::rotateY(0.12f));
    zeichne(r, modell("rollstuhl"), Mat4::translate(Vec3(6.6f, 0.02f, 29.0f)) * Mat4::rotateY(2.5f));
    zeichne(r, modell("bett"), Mat4::translate(Vec3(3.6f, 0.02f, 26.4f)) * Mat4::rotateY(1.2f));
    zeichne(r, modell("schranke"), Mat4::translate(Vec3(BREIT + 0.6f, y, 10.0f)) * Mat4::rotateY(-HALF_PI));
    zeichne(r, modell("schranke"), Mat4::translate(Vec3(66.0f, 0.02f, 10.0f)) * Mat4::rotateY(-HALF_PI));
    for (int i = 0; i < 24; i++) {
        float x = -26.0f + i * 4.05f;
        if (x > 3.0f && x < 20.0f) continue;
        zeichne(r, modell("zaun"), Mat4::translate(Vec3(x, 0, 50.0f)), false);
    }
    const Vec3 laternen[] = { Vec3(3.6f, 0, 36), Vec3(21.6f, 0, 46), Vec3(45, 0, 35.2f), Vec3(63.5f, 0, 24), Vec3(-9, 0, 30) };
    for (int i = 0; i < 5; i++) {
        float k = i == 1 && std::sin(zeit * 11.0f) + std::sin(zeit * 27.0f + 1.0f) > 1.0f ? 0.1f : 1.0f;
        zeichne(r, modell("laterne"), Mat4::translate(laternen[i]), true, Vec4(k, k, k, 1));
        RenderLight q;
        q.position = laternen[i] + Vec3(0, 6.5f, 1.4f);
        q.direction = Vec3(0, -1, 0);
        q.spot = true;
        q.innerAngle = 0.5f;
        q.outerAngle = 1.1f;
        q.color = Vec3(1.0f, 0.68f, 0.34f);
        q.intensity = 26.0f * k;
        q.range = 15.0f;
        q.castShadows = startbild && i < 3;
        q.volumetric = 1.0f;
        q.priority = 40.0f - i;
        r.submitLight(q);
    }
    {
        RenderLight q;
        q.position = Vec3(12, 3.3f, TIEF + 2.6f);
        q.color = Vec3(1.0f, 0.20f, 0.12f);
        q.intensity = 5.0f * e2;
        q.range = 8.0f;
        q.volumetric = 0.8f;
        r.submitLight(q);
    }
    if (startbild) {
        for (int i = 0; i < 5; i++) {
            RenderLight q;
            q.position = Vec3(3.0f + i * 9.5f, 0.5f, TIEF + 6.5f);
            q.direction = normalize(Vec3(0, 0.95f, -0.75f));
            q.spot = true;
            q.innerAngle = 0.35f;
            q.outerAngle = 0.95f;
            q.color = i % 2 ? Vec3(0.62f, 0.86f, 1.0f) : Vec3(1.0f, 0.80f, 0.52f);
            q.intensity = 90.0f;
            q.range = 30.0f;
            q.volumetric = 0.5f;
            q.priority = 80.0f;
            r.submitLight(q);
        }
    }
    static const char* BAEUME[] = { "baum_tanne", "baum_fichte", "totbaum" };
    for (int i = 0; i < 70; i++) {
        float a = zufall(i * 1.7f + 0.2f), b = zufall(i * 2.9f + 4.0f), c = zufall(i * 5.3f + 9.0f);
        Vec3 p;
        if (i < 22) p = Vec3(-12.0f - a * 34.0f, 0, -30.0f + b * 74.0f);
        else if (i < 40) p = Vec3(76.0f + a * 34.0f, 0, -30.0f + b * 74.0f);
        else p = Vec3(-30.0f + a * 120.0f, 0, -14.0f - b * 34.0f);
        int art = p.z > 20.0f || c > 0.72f ? 2 : c > 0.35f ? 1 : 0;
        float s = 0.85f + zufall(i * 7.7f) * 0.6f;
        zeichne(r, modell(BAEUME[art]), Mat4::translate(p) * Mat4::rotateY(a * TAU) * Mat4::scale(Vec3(s, s, s)), false, Vec4(0.55f, 0.60f, 0.55f, 1));
    }
    const Vec3 tote[] = { Vec3(-3.5f, 0, 40), Vec3(28.0f, 0, 48.2f), Vec3(1.2f, 0, 47.5f), Vec3(61, 0, 46.5f) };
    for (int i = 0; i < 4; i++) zeichne(r, modell("totbaum"), Mat4::translate(tote[i]) * Mat4::rotateY(i * 1.9f) * Mat4::scale(Vec3(1.25f, 1.25f, 1.25f)));
    for (int i = 0; i < 12; i++) {
        float x = 22.0f + i * 1.95f;
        zeichne(r, modell("busch_rund"), Mat4::translate(Vec3(x, 0, 25.9f)) * Mat4::rotateY(i * 1.3f) * Mat4::scale(Vec3(0.8f, 0.7f, 0.8f)), false, Vec4(0.5f, 0.55f, 0.5f, 1));
    }
    for (int i = 0; i < 9; i++) {
        float x = -90.0f + i * 27.0f;
        zeichne(r, modell("hochhaus"), Mat4::translate(Vec3(x + 8.0f * zufall(i + 3.0f), -2.0f, -78.0f - 24.0f * zufall(i + 7.0f))) * Mat4::rotateY(zufall(i + 1.0f)), false, Vec4(0.6f, 0.6f, 0.7f, 1));
    }
}

}
