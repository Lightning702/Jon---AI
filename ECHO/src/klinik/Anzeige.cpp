#include "Klinik.h"
#include "Texte.h"

using namespace echo;

namespace klinik {

namespace {

const Vec4 HELL(0.93f, 0.94f, 0.92f, 1.0f);
const Vec4 MATT(0.62f, 0.66f, 0.66f, 1.0f);
const Vec4 ROT(0.86f, 0.16f, 0.12f, 1.0f);

Vec4 mit(const Vec4& f, float a) { return Vec4(f.x, f.y, f.z, f.w * a); }

const char* REGLER[] = { "Mausempfindlichkeit", "Lautstärke", "Helligkeit", "Grafik", "Schwierigkeit", "Vollbild", "Zurück" };
const int REGLERZAHL = 7;
const char* GRAFIK[] = { "Sparsam", "Mittel", "Hoch", "Maximal" };
const char* SCHWER[] = { "Geschichte", "Normal", "Albtraum" };

struct Feld { float x, y, b, h; };

Feld menueFeld(int i, float w, float h, bool pause) {
    float gr = h * 0.052f;
    float y = (pause ? h * 0.40f : h * 0.50f) + i * h * 0.068f;
    return { w * 0.065f, y, h * 0.52f, gr };
}

Feld reglerFeld(int i, float w, float h) {
    (void)w;
    return { w * 0.065f, h * 0.30f + i * h * 0.078f, h * 0.86f, h * 0.056f };
}

bool drin(const Vec2& m, const Feld& f) { return m.x >= f.x && m.x <= f.x + f.b && m.y >= f.y - f.h * 0.15f && m.y <= f.y + f.h * 1.05f; }

}

std::vector<std::string> Klinik::menuePunkte() const {
    if (lage == Lage::Pause) return { "Weiterspielen", "Einstellungen", "Zum Startbildschirm" };
    std::vector<std::string> p;
    Stand s;
    if (lesenStand(s)) p.push_back("Weiterspielen");
    p.push_back("Neues Spiel");
    p.push_back("Einstellungen");
    p.push_back("Zur Spielesammlung");
    return p;
}

void Klinik::menueWaehlen(int i) {
    std::vector<std::string> p = menuePunkte();
    if (i < 0 || i >= (int)p.size()) return;
    const std::string& t = p[(size_t)i];
    audio->play2D(SFX_CLICK, 0.6f, 0.8f);
    if (t == "Einstellungen") {
        inEinstellungen = true;
        reglerWahl = 0;
    } else if (t == "Neues Spiel") {
        neuesSpiel();
        lage = Lage::Vorspann;
        lageZeit = 0.0f;
        blende = 1.0f;
        audio->play2D(SFX_PHONE_RING, 0.5f, 1.0f);
        if (!probe) fenster->setCursorLocked(true);
    } else if (t == "Weiterspielen" && lage == Lage::Pause) {
        lage = Lage::Spiel;
        if (!probe) fenster->setCursorLocked(true);
    } else if (t == "Weiterspielen") {
        Stand s;
        if (!lesenStand(s)) return;
        aufbauen(s);
        gesichert = stand;
        lage = Lage::Spiel;
        lageZeit = 0.0f;
        blende = 1.0f;
        if (!probe) fenster->setCursorLocked(true);
    } else if (t == "Zum Startbildschirm") {
        schliessen();
        oeffnen();
    } else {
        schliessen();
        zurSammlung = true;
    }
}

void Klinik::menueSchritt(float dt) {
    (void)dt;
    if (inEinstellungen) { einstellungSchritt(); return; }
    Input& in = fenster->input();
    float w = (float)fenster->width(), h = (float)fenster->height();
    std::vector<std::string> p = menuePunkte();
    int n = (int)p.size();
    menueWahl = clampi(menueWahl, 0, n - 1);
    bool maus = lengthSq(in.mouseDelta()) > 0.0f || in.mousePressed(MOUSE_LEFT);
    int unter = -1;
    for (int i = 0; i < n; i++) if (drin(in.mousePos(), menueFeld(i, w, h, lage == Lage::Pause))) unter = i;
    if (maus && unter >= 0 && unter != menueWahl) { menueWahl = unter; audio->play2D(SFX_CLICK, 0.2f, 1.4f); }
    if (in.keyPressed(KEY_UP) || in.keyPressed(KEY_W)) { menueWahl = (menueWahl + n - 1) % n; audio->play2D(SFX_CLICK, 0.2f, 1.4f); }
    if (in.keyPressed(KEY_DOWN) || in.keyPressed(KEY_S)) { menueWahl = (menueWahl + 1) % n; audio->play2D(SFX_CLICK, 0.2f, 1.4f); }
    if (in.keyPressed(KEY_ENTER) || in.keyPressed(KEY_SPACE) || (in.mousePressed(MOUSE_LEFT) && unter == menueWahl)) { menueWaehlen(menueWahl); return; }
    if (in.keyPressed(KEY_ESCAPE) && lageZeit > 0.2f) menueWaehlen(lage == Lage::Pause ? 0 : n - 1);
}

void Klinik::einstellungSchritt() {
    Input& in = fenster->input();
    float w = (float)fenster->width(), h = (float)fenster->height();
    auto zurueck = [&]() {
        inEinstellungen = false;
        reglerGriff = -1;
        einstellungenAnwenden(true);
        einstellungenSchreiben();
        audio->play2D(SFX_CLICK, 0.5f, 0.8f);
    };
    if (in.keyPressed(KEY_ESCAPE)) { zurueck(); return; }
    if (in.keyPressed(KEY_UP) || in.keyPressed(KEY_W)) reglerWahl = (reglerWahl + REGLERZAHL - 1) % REGLERZAHL;
    if (in.keyPressed(KEY_DOWN) || in.keyPressed(KEY_S)) reglerWahl = (reglerWahl + 1) % REGLERZAHL;
    int unter = -1;
    for (int i = 0; i < REGLERZAHL; i++) if (drin(in.mousePos(), reglerFeld(i, w, h))) unter = i;
    if (unter >= 0 && (lengthSq(in.mouseDelta()) > 0.0f || in.mousePressed(MOUSE_LEFT)) && reglerGriff < 0) reglerWahl = unter;
    if (in.mousePressed(MOUSE_LEFT) && unter >= 0) reglerGriff = unter;
    int schub = (in.keyPressed(KEY_RIGHT) || in.keyPressed(KEY_D) ? 1 : 0) - (in.keyPressed(KEY_LEFT) || in.keyPressed(KEY_A) ? 1 : 0);
    bool ok = in.keyPressed(KEY_ENTER) || in.keyPressed(KEY_SPACE) || (in.mousePressed(MOUSE_LEFT) && unter == reglerWahl);
    float* werte[3] = { &wahl.maus, &wahl.laut, &wahl.hell };
    if (reglerWahl < 3 && schub) { *werte[reglerWahl] = clampf(*werte[reglerWahl] + schub * 0.05f, 0.0f, 1.0f); einstellungenAnwenden(false); audio->play2D(SFX_CLICK, 0.3f, 1.2f); }
    if (reglerGriff >= 0 && reglerGriff < 3) {
        Feld f = reglerFeld(reglerGriff, w, h);
        float x0 = f.x + h * 0.42f, b = h * 0.34f;
        *werte[reglerGriff] = clampf((in.mousePos().x - x0) / b, 0.0f, 1.0f);
        einstellungenAnwenden(false);
    }
    if (!in.mouse(MOUSE_LEFT)) reglerGriff = -1;
    if (reglerWahl == 3 && (schub || ok)) {
        int g = wahl.grafik < 0 ? renderer->quality().preset : wahl.grafik;
        wahl.grafik = schub ? clampi(g + schub, 0, 3) : (g + 1) % 4;
        startPreset = -1;
        einstellungenAnwenden(true);
        audio->play2D(SFX_CLICK, 0.3f, 1.2f);
    }
    if (reglerWahl == 4 && (schub || ok)) {
        wahl.schwer = schub ? clampi(wahl.schwer + schub, 0, 2) : (wahl.schwer + 1) % 3;
        audio->play2D(SFX_CLICK, 0.3f, 1.2f);
    }
    if (reglerWahl == 5 && (schub || ok)) fenster->toggleFullscreen();
    if (reglerWahl == 6 && ok) zurueck();
}

void Klinik::balken(float x, float y, float b, float h, float k, const Vec4& f) {
    ui->rect(x, y, b, h, Vec4(0, 0, 0, 0.5f * f.w));
    ui->rect(x, y, b * clampf(k, 0.0f, 1.0f), h, f);
}

void Klinik::menueZeichnen() {
    float w = (float)fenster->width(), h = (float)fenster->height();
    bool pause = lage == Lage::Pause;
    if (pause) ui->rect(0, 0, w, h, Vec4(0, 0, 0, 0.55f));
    ui->gradientRectH(0, 0, w * 0.46f, h, Vec4(0.004f, 0.006f, 0.010f, 0.80f), Vec4(0.004f, 0.006f, 0.010f, 0.0f));
    if (inEinstellungen) { einstellungZeichnen(); return; }

    float x = w * 0.065f;
    if (pause) {
        ui->text("Pause", x, h * 0.24f, h * 0.085f, HELL);
        ui->text(auftrag(), x, h * 0.345f, h * 0.026f, MATT);
    } else {
        float zuck = std::sin(zeit * 1.7f) + std::sin(zeit * 13.0f) * 0.7f + std::sin(zeit * 41.0f) * 0.5f > 1.1f ? 0.45f : 1.0f;
        ui->text("ECHO", x - h * 0.008f, h * 0.17f, h * 0.19f, mit(HELL, 0.35f + 0.65f * zuck), ALIGN_LEFT, h * 0.022f);
        ui->text("ECHO", x + h * 0.004f, h * 0.176f, h * 0.19f, mit(HELL, 0.10f), ALIGN_LEFT, h * 0.022f);
        ui->rect(x, h * 0.385f, h * 0.10f, h * 0.0045f, ROT);
        ui->text("Klinik St. Elias. 3:07 Uhr. Sie sieht dich nicht. Sie hört dich.", x, h * 0.41f, h * 0.026f, MATT);
    }
    std::vector<std::string> p = menuePunkte();
    for (int i = 0; i < (int)p.size(); i++) {
        Feld f = menueFeld(i, w, h, pause);
        bool an = i == menueWahl;
        if (an) {
            ui->gradientRectH(f.x - h * 0.02f, f.y - h * 0.006f, f.b, f.h + h * 0.008f, Vec4(0.62f, 0.09f, 0.07f, 0.62f), Vec4(0.62f, 0.09f, 0.07f, 0.0f));
            ui->rect(f.x - h * 0.02f, f.y - h * 0.006f, h * 0.005f, f.h + h * 0.008f, HELL);
        }
        ui->text(p[(size_t)i], f.x, f.y + h * 0.006f, h * 0.036f, an ? HELL : MATT);
    }
    const char* hilfe = pause ? "WASD gehen    Umschalt rennen    Strg schleichen    E benutzen    F Lampe    R Batterien    H Wegweiser"
                              : "Kopfhörer empfohlen. Enthält viele Schreckmomente, laute Geräusche und flackerndes Licht.";
    ui->text(hilfe, x, h * 0.93f, h * 0.021f, mit(MATT, 0.85f));
}

void Klinik::einstellungZeichnen() {
    float w = (float)fenster->width(), h = (float)fenster->height();
    ui->text("Einstellungen", w * 0.065f, h * 0.15f, h * 0.075f, HELL);
    float werte[3] = { wahl.maus, wahl.laut, wahl.hell };
    for (int i = 0; i < REGLERZAHL; i++) {
        Feld f = reglerFeld(i, w, h);
        bool an = i == reglerWahl;
        if (an) ui->gradientRectH(f.x - h * 0.02f, f.y - h * 0.004f, f.b, f.h, Vec4(0.62f, 0.09f, 0.07f, 0.5f), Vec4(0.62f, 0.09f, 0.07f, 0.0f));
        ui->text(REGLER[i], f.x, f.y + h * 0.008f, h * 0.032f, an ? HELL : MATT);
        float rx = f.x + h * 0.42f;
        if (i < 3) {
            float y = f.y + h * 0.024f;
            balken(rx, y, h * 0.34f, h * 0.008f, werte[i], an ? HELL : MATT);
            ui->circle(rx + h * 0.34f * werte[i], y + h * 0.004f, h * 0.012f, 24, HELL);
            ui->text(std::to_string((int)(werte[i] * 100.0f + 0.5f)), rx + h * 0.40f, f.y + h * 0.010f, h * 0.026f, MATT, ALIGN_LEFT);
        } else if (i < 6) {
            std::string t = i == 3 ? GRAFIK[clampi(wahl.grafik < 0 ? renderer->quality().preset : wahl.grafik, 0, 3)] : i == 4 ? SCHWER[wahl.schwer] : fenster->fullscreen() ? "An" : "Aus";
            ui->text("‹", rx - h * 0.03f, f.y + h * 0.006f, h * 0.034f, an ? HELL : mit(MATT, 0.4f));
            ui->text(t, rx + h * 0.10f, f.y + h * 0.008f, h * 0.032f, HELL, ALIGN_CENTER);
            ui->text("›", rx + h * 0.22f, f.y + h * 0.006f, h * 0.034f, an ? HELL : mit(MATT, 0.4f));
        }
    }
    const char* t = reglerWahl == 4 ? (wahl.schwer == 0 ? "Langsamere Gegnerin, schwaches Gehör, Lampe hält länger." : wahl.schwer == 1 ? "So ist das Spiel gedacht." : "Sie hört weiter, läuft schneller und du hast weniger Ruhe.") : "Pfeiltasten oder Maus. Esc speichert und geht zurück.";
    ui->text(t, w * 0.065f, h * 0.885f, h * 0.023f, MATT);
}

bool Klinik::projizieren(const Vec3& p, float& x, float& y) const {
    Vec4 c = kamera.viewProj * Vec4(p.x, p.y, p.z, 1.0f);
    if (c.w <= 0.05f) return false;
    x = (c.x / c.w * 0.5f + 0.5f) * fenster->width();
    y = (0.5f - c.y / c.w * 0.5f) * fenster->height();
    return true;
}

void Klinik::spielZeichnen() {
    float w = (float)fenster->width(), h = (float)fenster->height();
    float mx = w * 0.5f, my = h * 0.5f;

    if (angst > 0.05f || schock > 0.05f) {
        float a = std::max(angst * 0.35f, schock * 0.5f);
        float r = h * 0.28f;
        Vec4 innen(0.22f, 0.0f, 0.0f, 0.0f), aussen(0.10f, 0.0f, 0.0f, a);
        ui->gradientRect(0, 0, w, r, aussen, innen);
        ui->gradientRect(0, h - r, w, r, innen, aussen);
        ui->gradientRectH(0, 0, r, h, aussen, innen);
        ui->gradientRectH(w - r, 0, r, h, innen, aussen);
    }

    if (griff.art != Greifbar::NICHTS) {
        ui->circle(mx, my, h * 0.0045f, 20, HELL);
        ui->ring(mx, my, h * 0.013f, h * 0.0018f, 1.0f, mit(HELL, 0.7f));
        float tb = ui->font().measure(griff.text, h * 0.026f) + h * 0.060f;
        ui->rect(mx - tb * 0.5f, my + h * 0.034f, tb, h * 0.044f, Vec4(0, 0, 0, 0.55f));
        ui->rect(mx - tb * 0.5f, my + h * 0.034f, h * 0.036f, h * 0.044f, Vec4(0.62f, 0.09f, 0.07f, 0.9f));
        ui->text("E", mx - tb * 0.5f + h * 0.018f, my + h * 0.041f, h * 0.028f, HELL, ALIGN_CENTER);
        ui->text(griff.text, mx - tb * 0.5f + h * 0.047f, my + h * 0.042f, h * 0.026f, HELL);
    } else if (fahrt < 0.0f) {
        ui->circle(mx, my, h * 0.0025f, 14, mit(HELL, 0.55f));
    }

    for (const Marke& m : haus.plan.marken) {
        if (m.ebene != ebeneJetzt || (m.art != "ding" && m.art != "zettel")) continue;
        float d = distance(m.ort, spieler.eyePosition());
        if (d > 4.5f || d < 0.4f) continue;
        bool da = m.art == "zettel" ? !(stand.zettel & (1 << m.wert)) : m.name == "rekorder" ? !stand.rekorder : true;
        if (m.name == "taschenlampe") da = !stand.lampe;
        else if (m.name == "karte") da = !stand.karte;
        else if (m.name == "sicherung") da = !(stand.sicherungen & (1 << (m.wert - 1)));
        else if (m.name == "kellerschluessel") da = !stand.schluessel;
        else if (m.name == "batterie") da = !(stand.batterien & 1);
        else if (m.name == "batterie2") da = !(stand.batterien & 2);
        else if (m.name == "batterie3") da = !(stand.batterien & 4);
        float x, y;
        if (!da || !projizieren(m.ort + Vec3(0, 0.10f, 0), x, y)) continue;
        if (!haus.welt.lineOfSight(spieler.eyePosition(), m.ort + Vec3(0, 0.15f, 0))) continue;
        float a = 0.65f * (1.0f - smoothstepf(3.0f, 4.5f, d)) * (0.7f + 0.3f * std::sin(zeit * 4.0f));
        ui->diamond(x, y, h * 0.0060f, mit(HELL, a));
    }

    if (auftragZeit > 0.0f && !auftragText.empty()) {
        float a = smoothstepf(0.0f, 1.0f, auftragZeit) * (1.0f - blende);
        bool eilig = stand.telefon;
        ui->rect(h * 0.045f, h * 0.050f, h * 0.0045f, h * 0.048f, mit(ROT, a));
        ui->textShadow(auftragText, h * 0.062f, h * 0.058f, h * 0.031f, mit(eilig ? Vec4(1.0f, 0.42f, 0.34f, 1) : HELL, a));
    }
    if (titelZeit > 0.0f && !raumTitel.empty() && auftragZeit <= 0.0f) {
        float a = smoothstepf(0.0f, 0.8f, titelZeit) * smoothstepf(3.0f, 2.6f, titelZeit) * 0.75f;
        ui->textShadow(raumTitel, h * 0.062f, h * 0.058f, h * 0.028f, mit(MATT, a));
    }
    if (hinweisZeit > 0.0f) {
        Vec3 z = wegZu(naechstesZiel());
        Vec3 d = z - spieler.position();
        float winkel = wrapAngle(std::atan2(d.x, -d.z) - spieler.yawAngle());
        float a = smoothstepf(0.0f, 0.7f, hinweisZeit);
        float r = h * 0.13f;
        ui->arrow(mx + std::sin(winkel) * r, my - std::cos(winkel) * r, h * 0.020f, winkel, Vec4(1.0f, 0.86f, 0.58f, a));
        char b[32];
        std::snprintf(b, sizeof(b), "%d m", (int)length(Vec2(d.x, d.z)));
        ui->text(b, mx + std::sin(winkel) * r * 1.35f, my - std::cos(winkel) * r * 1.35f - h * 0.012f, h * 0.022f, Vec4(1.0f, 0.86f, 0.58f, a), ALIGN_CENTER);
    }
    if (meldungZeit > 0.0f) {
        float a = smoothstepf(0.0f, 0.5f, meldungZeit);
        ui->textShadow(meldungText, mx, h * 0.665f, h * 0.030f, mit(HELL, a), ALIGN_CENTER);
    }
    if (!rede.empty()) {
        auto z = ui->font().wrap(rede.front().first, h * 0.031f, w * 0.62f);
        float y = h * 0.835f - (float)z.size() * h * 0.020f;
        float breit = 0.0f;
        for (const auto& s : z) breit = std::max(breit, ui->font().measure(s, h * 0.031f));
        ui->rect(mx - breit * 0.5f - h * 0.02f, y - h * 0.010f, breit + h * 0.04f, z.size() * h * 0.042f + h * 0.018f, Vec4(0, 0, 0, 0.55f));
        for (const auto& s : z) { ui->text(s, mx, y, h * 0.031f, HELL, ALIGN_CENTER); y += h * 0.042f; }
    }

    if (stand.lampe) {
        float x = h * 0.045f, y = h * 0.935f;
        float k = lampe.batteryLevel();
        Vec4 f = k < 0.2f ? mit(ROT, 0.6f + 0.4f * std::sin(zeit * 6.0f)) : mit(HELL, lampe.isOn() ? 0.85f : 0.4f);
        ui->rectOutline(x, y, h * 0.060f, h * 0.022f, h * 0.0022f, f);
        ui->rect(x + h * 0.060f, y + h * 0.006f, h * 0.004f, h * 0.010f, f);
        ui->rect(x + h * 0.005f, y + h * 0.005f, h * 0.050f * k, h * 0.012f, f);
        if (lampe.spareBatteries() > 0) ui->text("+" + std::to_string(lampe.spareBatteries()) + "  R", x + h * 0.074f, y - h * 0.002f, h * 0.022f, mit(MATT, 0.9f));
        if (stand.sicherungen && !stand.eingesetzt) {
            for (int i = 0; i < 3; i++) {
                float sx = x + h * 0.15f + i * h * 0.026f;
                bool hat = stand.sicherungen & (1 << i);
                ui->rectOutline(sx, y, h * 0.016f, h * 0.022f, h * 0.002f, mit(HELL, 0.5f));
                if (hat) ui->rect(sx + h * 0.004f, y + h * 0.004f, h * 0.008f, h * 0.014f, Vec4(0.98f, 0.76f, 0.30f, 0.95f));
            }
        }
    }
    if (spieler.stamina() < 0.98f) {
        float b = h * 0.16f;
        balken(mx - b * 0.5f, h * 0.955f, b, h * 0.004f, spieler.stamina(), mit(HELL, 0.6f));
    }
    {
        float x = w - h * 0.075f, y = h * 0.925f;
        for (int i = 0; i < 3; i++) {
            float an = clampf(eigenLaut * 3.4f - i, 0.0f, 1.0f);
            Vec4 f = i == 2 ? ROT : HELL;
            ui->ring(x, y, h * (0.012f + 0.011f * i), h * 0.0022f, 1.0f, mit(f, 0.12f + 0.75f * an));
        }
        ui->circle(x, y, h * 0.004f, 14, mit(HELL, 0.8f));
        if (versteck >= 0) ui->text("Versteckt", w - h * 0.045f, h * 0.865f, h * 0.024f, MATT, ALIGN_RIGHT);
        else if (spieler.isCrouching()) ui->text("Leise", w - h * 0.045f, h * 0.865f, h * 0.024f, mit(MATT, 0.8f), ALIGN_RIGHT);
    }

    Vec3 p = spieler.position();
    if (stand.strom && fahrt < 0.0f && p.x > 20.75f && p.x < 23.25f && p.z > 13.72f && p.z < 16.0f) {
        static const char* E[] = { "Keller", "Erdgeschoss", "Chirurgie", "Station", "Parkdeck" };
        float x = w * 0.70f, y = h * 0.36f;
        ui->rect(x, y, h * 0.30f, h * 0.27f, Vec4(0.02f, 0.025f, 0.03f, 0.78f));
        for (int i = 0; i < EBENEN; i++) {
            int e = EBENEN - 1 - i;
            bool hier = e == ebeneJetzt, zu = stand.telefon && e != EBENE_PARK;
            float zy = y + h * 0.016f + i * h * 0.049f;
            ui->circle(x + h * 0.034f, zy + h * 0.018f, h * 0.016f, 24, hier ? Vec4(1.0f, 0.75f, 0.32f, 1) : Vec4(0.25f, 0.28f, 0.30f, 1));
            ui->text(std::to_string(e + 1), x + h * 0.034f, zy + h * 0.004f, h * 0.026f, hier ? Vec4(0, 0, 0, 1) : HELL, ALIGN_CENTER);
            ui->text(E[e], x + h * 0.066f, zy + h * 0.004f, h * 0.026f, zu ? mit(MATT, 0.35f) : HELL);
        }
    }
}

void Klinik::drawOverlay() {
    float w = (float)fenster->width(), h = (float)fenster->height();
    if (lage == Lage::Start) {
        float r = h / 1080.0f;
        for (int i = 0; i < 150; i++) {
            float a = hash11(i * 1.31f), b = hash11(i * 2.77f + 3.0f), t = std::fmod(zeit * (1.5f + b) + a * 7.0f, 1.0f);
            float x = std::fmod(b * 1.37f + t * 0.03f, 1.0f) * w, y = t * (h * 1.1f) - h * 0.05f;
            ui->rotatedQuad(x, y, 1.1f * r, (26.0f + 34.0f * b) * r, -0.10f, Vec4(0.62f, 0.72f, 0.88f, 0.05f + 0.07f * a + blitz * 0.10f));
        }
        blende = std::max(0.0f, 1.0f - lageZeit * 0.8f);
        menueZeichnen();
        if (blende > 0.0f) ui->rect(0, 0, w, h, Vec4(0, 0, 0, blende));
        return;
    }
    if (lage == Lage::Vorspann) {
        for (int i = 0; i < 4; i++) {
            float von = 0.6f + i * 3.9f;
            float a = smoothstepf(von, von + 1.0f, lageZeit) * (1.0f - smoothstepf(15.8f, 16.8f, lageZeit));
            ui->text(INTRO[i], w * 0.5f, h * 0.34f + i * h * 0.075f, h * 0.034f, mit(i == 3 ? Vec4(0.95f, 0.30f, 0.24f, 1) : HELL, a), ALIGN_CENTER);
        }
        ui->text("Leertaste überspringt", w - h * 0.045f, h * 0.935f, h * 0.022f, mit(MATT, 0.6f), ALIGN_RIGHT);
        return;
    }
    if (lage == Lage::Spiel) spielZeichnen();
    if (lage == Lage::Pause) menueZeichnen();
    if (lage == Lage::Lesen) {
        float a = smoothstepf(0.0f, 0.25f, lageZeit);
        ui->rect(0, 0, w, h, Vec4(0, 0, 0, 0.62f * a));
        float b = h * 0.84f, x = (w - b) * 0.5f;
        std::string titel = rekorderText ? "Tonband" : ZETTEL[lesend].titel;
        std::string text = rekorderText ? REKORDER : ZETTEL[lesend].text;
        auto z = ui->font().wrap(text, h * 0.030f, b - h * 0.12f);
        float hoch = h * 0.17f + z.size() * h * 0.043f;
        float y = (h - hoch) * 0.5f;
        ui->rect(x + h * 0.008f, y + h * 0.010f, b, hoch, Vec4(0, 0, 0, 0.45f * a));
        ui->gradientRect(x, y, b, hoch, Vec4(0.86f, 0.82f, 0.70f, a), Vec4(0.74f, 0.69f, 0.56f, a));
        Vec4 tinte(0.13f, 0.11f, 0.10f, a);
        ui->text(titel, x + h * 0.06f, y + h * 0.040f, h * 0.036f, tinte);
        ui->rect(x + h * 0.06f, y + h * 0.092f, h * 0.10f, h * 0.0025f, Vec4(0.55f, 0.12f, 0.10f, a));
        ui->textBlock(z, x + h * 0.06f, y + h * 0.115f, h * 0.030f, tinte, ALIGN_LEFT, 1.43f);
        ui->text("E schließen", w * 0.5f, std::min(y + hoch + h * 0.022f, h * 0.95f), h * 0.024f, mit(MATT, a), ALIGN_CENTER);
    }
    if (lage == Lage::Tod && lageZeit > 1.4f) {
        float a = smoothstepf(1.6f, 2.2f, lageZeit) * (1.0f - smoothstepf(3.8f, 4.2f, lageZeit));
        ui->text(todText, w * 0.5f, h * 0.45f, h * 0.050f, mit(HELL, a), ALIGN_CENTER);
        ui->text("Du wachst dort auf, wo du zuletzt sicher warst.", w * 0.5f, h * 0.54f, h * 0.026f, mit(MATT, a), ALIGN_CENTER);
    }
    if (blende > 0.0f && lage != Lage::Tod && lage != Lage::Pause) ui->rect(0, 0, w, h, Vec4(0, 0, 0, blende));
    if (lage == Lage::Schluss) {
        const char* const* t = gutesEnde ? ENDE_B : ENDE_A;
        for (int i = 0; i < 5; i++) {
            float von = 3.0f + i * 3.7f;
            float a = smoothstepf(von, von + 1.1f, lageZeit) * (1.0f - smoothstepf(25.4f, 26.6f, lageZeit));
            ui->text(t[i], w * 0.5f, h * 0.27f + i * h * 0.085f, i == 4 ? h * 0.046f : h * 0.031f, mit(i == 4 ? Vec4(1.0f, 0.80f, 0.52f, 1) : HELL, a), ALIGN_CENTER);
        }
        float a = smoothstepf(20.0f, 21.0f, lageZeit) * (1.0f - smoothstepf(25.4f, 26.6f, lageZeit));
        int z = 0;
        for (int i = 0; i < 5; i++) z += (stand.zettel >> i) & 1;
        char b[160];
        std::snprintf(b, sizeof(b), "%d:%02d Minuten    %d von 5 Zetteln gelesen    %d Mal erwischt", (int)stand.zeit / 60, (int)stand.zeit % 60, z, stand.tode);
        ui->text(b, w * 0.5f, h * 0.76f, h * 0.026f, mit(MATT, a), ALIGN_CENTER);
        if (!gutesEnde) ui->text("Wer alle fünf Zettel liest, weiß am Telefon, was zu sagen ist.", w * 0.5f, h * 0.81f, h * 0.024f, mit(MATT, a), ALIGN_CENTER);
    }
}

}
