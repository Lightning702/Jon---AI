#pragma once

#include "Plan.h"
#include "../physics/PhysicsWorld.h"
#include "../render/Renderer.h"
#include "../render/Mesh.h"
#include "../render/Modell.h"
#include <map>

namespace klinik {

using echo::Collider;
using echo::DrawCall;
using echo::Mesh;
using echo::MeshBuilder;
using echo::PhysicsWorld;
using echo::Renderer;
using echo::RenderLight;

struct Seite {
    Vec3 o, u, n;
    Vec3 bei(float a, float y, float d) const { return Vec3(o.x, 0, o.z) + u * a + Vec3(0, y, 0) - n * d; }
};

struct TuerStand {
    int raumA = -1, raumB = -1;
    float auf = 0.0f, ziel = 0.0f, richtung = 1.0f;
    bool gesperrt = false;
    int kollision = -1;
    float ruettel = 0.0f;
    AABB rahmen;
    Vec3 mitte;
};

struct LampenStand {
    int raum = -1;
    float hell = 0.0f;
    float sperre = 0.0f;
    float saat = 0.0f;
    bool tot = false;
};

struct DingStand {
    const Mesh* netz = nullptr;
    Mat4 lage;
    AABB box;
    int raum = -1;
    int kollision = -1;
    bool da = true;
    float mass = 1.0f;
};

struct Fensterplatz {
    int ebene = 0;
    char wand = 'n';
    bool blind = false;
    Mat4 lage;
    AABB box;
    float licht = 0.0f;
    float saat = 0.0f;
};

struct Umgebung {
    bool draussen = false;
    bool notstrom = true;
    bool strom = false;
    bool alarm = false;
    float deckLicht = 1.0f;
    float blitz = 0.0f;
};

class Haus {
public:
    bool bauen();
    void aufloesen();
    void zuruecksetzen();
    void aktualisieren(float dt, float zeit);

    void zeichnenInnen(Renderer& r, const echo::CameraData& kam, const Vec3& auge, float zeit, const Umgebung& u);
    void zeichnenAussen(Renderer& r, float zeit, const Umgebung& u, bool startbild);

    const Mesh* modell(const std::string& name);
    void zeichne(Renderer& r, const Mesh* netz, const Mat4& lage, bool schatten = true, const Vec4& farbe = Vec4(1, 1, 1, 1));

    int raumBei(const Vec3& p) const { return plan.raumBei(ebeneBei(p.y), p.x, p.z); }
    bool sichtbar(int raum) const { return raum >= 0 && raum < (int)gesehen.size() && gesehen[(size_t)raum]; }

    void tuerBewegen(int i, bool auf, const Vec3& von);
    bool tuerOffen(int i) const { return tueren[(size_t)i].ziel > 0.5f; }
    bool durchlaessig(int i) const;
    Mat4 tuerlage(int i) const;

    bool weg(const Vec3& von, const Vec3& nach, std::vector<Vec3>& aus) const;
    bool frei(int ebene, float x, float z) const;
    Vec3 freierPlatz(const Vec3& p) const;

    void lichtAus(int raum, float dauer);
    void lampeAus(int i, float dauer);

    Plan plan;
    PhysicsWorld welt;
    std::vector<TuerStand> tueren;
    std::vector<LampenStand> lampen;
    std::vector<DingStand> dinge;
    std::vector<Fensterplatz> fenster;

private:
    struct Teilnetz { Mesh netz; AABB box; };
    void raumBauen(size_t i);
    void wandBauen(MeshBuilder& b, const Seite& s, float u0, float u1, float y0, float y1, const std::vector<Loch>& loecher,
                   int oben, const Vec4& farbeOben, int unten, const Vec4& farbeUnten, float sockel, float tiefe, float tiefeFenster);
    void flaeche(MeshBuilder& b, const Vec3& a, const Vec3& c, const Vec3& d, const Vec3& e, const Vec3& n);
    void quader(MeshBuilder& b, const Vec3& von, const Vec3& bis, bool kollision);
    void sperre(const Vec3& von, const Vec3& bis);
    void treppenBauen();
    void deckBauen();
    void fassadeBauen();
    void gelaendeBauen();
    void turmBauen();
    void raster();
    bool gangLaengs(int ebene, const Vec3& p) const;
    void sichtRechnen(const echo::CameraData& kam, const Vec3& auge);

    std::map<std::string, std::unique_ptr<Mesh>> modelle;
    echo::ModellBuch buch;
    std::vector<std::unique_ptr<Teilnetz>> raumnetze;
    Teilnetz deckNetz, fassade, gelaende, turm, dunkel, dach;
    std::vector<std::unique_ptr<Teilnetz>> scheiben;
    std::vector<const Teilnetz*> treppennetz;
    std::vector<char> gesehen;
    std::vector<unsigned char> gitter[EBENEN];
    static const int GX = 110, GZ = 60;
    static constexpr float ZELLE = 0.4f;
    bool gebaut = false;
};

}
