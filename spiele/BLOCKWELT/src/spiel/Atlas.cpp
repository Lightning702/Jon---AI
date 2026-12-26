#include "Atlas.hpp"

#include <algorithm>
#include <vector>

#include "fw/GL.hpp"

#ifndef GL_TEXTURE_2D_ARRAY
#define GL_TEXTURE_2D_ARRAY 0x8C1A
#endif
#ifndef GL_SRGB8_ALPHA8
#define GL_SRGB8_ALPHA8 0x8C43
#endif

namespace blockwelt {
namespace {

using namespace fw;

struct Bildpunkt {
    Vec3 farbe;
    float hoehe = 0.5f;
};

float streu(int x, int y, int saat) {
    unsigned h = static_cast<unsigned>(x) * 374761393u + static_cast<unsigned>(y) * 668265263u +
                 static_cast<unsigned>(saat) * 2246822519u;
    h = (h ^ (h >> 13)) * 1274126177u;
    h ^= h >> 16;
    return static_cast<float>(h & 0xffffffu) / 16777215.0f;
}

int umlauf(int a, int n) {
    int r = a % n;
    return r < 0 ? r + n : r;
}

float wolke(float u, float v, int px, int py, int saat) {
    float x = u * static_cast<float>(px);
    float y = v * static_cast<float>(py);
    int ix = static_cast<int>(std::floor(x));
    int iy = static_cast<int>(std::floor(y));
    float fx = x - static_cast<float>(ix);
    float fy = y - static_cast<float>(iy);
    fx = fx * fx * (3.0f - 2.0f * fx);
    fy = fy * fy * (3.0f - 2.0f * fy);
    float a = streu(umlauf(ix, px), umlauf(iy, py), saat);
    float b = streu(umlauf(ix + 1, px), umlauf(iy, py), saat);
    float c = streu(umlauf(ix, px), umlauf(iy + 1, py), saat);
    float d = streu(umlauf(ix + 1, px), umlauf(iy + 1, py), saat);
    return mische(mische(a, b, fx), mische(c, d, fx), fy);
}

float wolken(float u, float v, int p, int lagen, int saat) {
    float summe = 0.0f;
    float kraft = 0.5f;
    float ganz = 0.0f;
    for (int i = 0; i < lagen; ++i) {
        summe += wolke(u, v, p, p, saat + i * 17) * kraft;
        ganz += kraft;
        kraft *= 0.5f;
        p *= 2;
    }
    return summe / ganz;
}

struct Zelle {
    float nah = 9.0f;
    float zweit = 9.0f;
    float wert = 0.0f;
};

Zelle zellen(float u, float v, int p, int saat) {
    Zelle z;
    float x = u * static_cast<float>(p);
    float y = v * static_cast<float>(p);
    int ix = static_cast<int>(std::floor(x));
    int iy = static_cast<int>(std::floor(y));
    for (int dy = -1; dy <= 1; ++dy) {
        for (int dx = -1; dx <= 1; ++dx) {
            int cx = umlauf(ix + dx, p);
            int cy = umlauf(iy + dy, p);
            float qx = static_cast<float>(ix + dx) + 0.15f + 0.7f * streu(cx, cy, saat);
            float qy = static_cast<float>(iy + dy) + 0.15f + 0.7f * streu(cx, cy, saat + 5);
            float d = std::sqrt((qx - x) * (qx - x) + (qy - y) * (qy - y));
            if (d < z.nah) {
                z.zweit = z.nah;
                z.nah = d;
                z.wert = streu(cx, cy, saat + 9);
            } else if (d < z.zweit) {
                z.zweit = d;
            }
        }
    }
    return z;
}

Vec3 ton(int r, int g, int b) {
    return Vec3(static_cast<float>(r) / 255.0f, static_cast<float>(g) / 255.0f,
                static_cast<float>(b) / 255.0f);
}

Bildpunkt erde(float u, float v) {
    float n = wolken(u, v, 6, 4, 3);
    Zelle k = zellen(u, v, 7, 21);
    Bildpunkt p;
    p.farbe = mische(ton(104, 70, 45), ton(152, 108, 72), n);
    p.hoehe = 0.35f + n * 0.35f;
    float kiesel = sanft(0.27f, 0.2f, k.nah) * (k.wert > 0.62f ? 1.0f : 0.0f);
    p.farbe = mische(p.farbe, mische(ton(140, 124, 108), ton(178, 160, 140), k.wert), kiesel * 0.85f);
    p.hoehe += kiesel * 0.3f;
    return p;
}

Bildpunkt wiese(float u, float v) {
    float gross = wolken(u, v, 4, 3, 41);
    float halm = 0.0f;
    float hell = 0.0f;
    for (int i = 0; i < 3; ++i) {
        float schraeg = i == 0 ? 0.0f : (i == 1 ? 1.0f : -1.0f);
        float a = wolke(u + schraeg * v, v, 26, 5, 60 + i);
        float w = sanft(0.45f, 0.95f, a);
        if (w > halm) {
            halm = w;
            hell = streu(i, 3, 7);
        }
    }
    Bildpunkt p;
    p.farbe = mische(ton(82, 138, 46), ton(112, 168, 58), gross * 0.7f + halm * 0.24f);
    p.farbe = mische(p.farbe, ton(146, 190, 80), halm * hell * 0.14f);
    p.hoehe = 0.45f + halm * 0.22f;
    return p;
}

Bildpunkt fels(float u, float v, int saat, Vec3 dunkel, Vec3 hell) {
    float n = wolken(u, v, 4, 5, saat);
    Zelle a = zellen(u + n * 0.12f, v + n * 0.1f, 3, saat + 3);
    float riss = sanft(0.02f, 0.1f, a.zweit - a.nah);
    Bildpunkt p;
    p.farbe = mische(dunkel, hell, n * 0.75f + a.wert * 0.25f) * (0.72f + 0.28f * riss);
    p.hoehe = 0.2f + 0.45f * riss + n * 0.35f;
    return p;
}

Bildpunkt steine(float u, float v) {
    Zelle z = zellen(u, v, 4, 88);
    float rand = sanft(0.03f, 0.2f, z.zweit - z.nah);
    float n = wolken(u, v, 9, 3, 13);
    Bildpunkt p;
    p.farbe = mische(ton(98, 100, 104), ton(158, 156, 150), z.wert * 0.7f + n * 0.3f);
    p.farbe = mische(ton(58, 58, 60), p.farbe, rand);
    p.hoehe = 0.1f + rand * 0.65f + n * 0.2f;
    return p;
}

Bildpunkt ziegel(float u, float v) {
    float zeile = v * 4.0f;
    int reihe = static_cast<int>(std::floor(zeile));
    float x = u * 2.0f + ((reihe & 1) ? 0.5f : 0.0f);
    int spalte = umlauf(static_cast<int>(std::floor(x)), 2);
    float fx = x - std::floor(x);
    float fy = zeile - std::floor(zeile);
    float rand = std::min(std::min(fx, 1.0f - fx) * 2.0f, std::min(fy, 1.0f - fy));
    float stein = sanft(0.05f, 0.14f, rand);
    float n = wolken(u, v, 10, 3, 31);
    float w = streu(spalte, reihe, 77);
    Bildpunkt p;
    p.farbe = mische(ton(138, 62, 46), ton(188, 98, 70), w * 0.65f + n * 0.35f);
    p.farbe = mische(ton(188, 178, 164) * (0.8f + n * 0.25f), p.farbe, stein);
    p.hoehe = 0.15f + stein * 0.6f + n * 0.2f;
    return p;
}

Bildpunkt bretter(float u, float v) {
    float zeile = v * 4.0f;
    int reihe = static_cast<int>(std::floor(zeile));
    float fy = zeile - std::floor(zeile);
    float versatz = streu(reihe, 4, 19);
    float maser = wolke(u + versatz, v, 3, 40, 51) * 0.6f + wolke(u, v, 8, 64, 52) * 0.4f;
    float stoss = std::fabs(u - (0.2f + versatz * 0.6f));
    float fuge = sanft(0.02f, 0.09f, std::min(fy, 1.0f - fy)) * sanft(0.004f, 0.016f, stoss);
    Bildpunkt p;
    p.farbe = mische(ton(140, 98, 56), ton(196, 150, 94), maser * 0.7f + streu(reihe, 9, 2) * 0.3f);
    p.farbe = mische(ton(72, 48, 28), p.farbe, fuge);
    float nagel = std::min(std::sqrt((stoss - 0.05f) * (stoss - 0.05f) + (fy - 0.5f) * (fy - 0.5f) * 0.06f),
                           1.0f);
    if (nagel < 0.013f) p.farbe = ton(66, 62, 60);
    p.hoehe = 0.1f + fuge * 0.65f + maser * 0.2f;
    return p;
}

Bildpunkt rinde(float u, float v) {
    float zug = wolke(u, v, 4, 3, 70) * 0.08f;
    float n = wolke(u + zug, v, 14, 3, 71) * 0.65f + wolke(u, v, 30, 9, 72) * 0.35f;
    float spalt = sanft(0.28f, 0.46f, n);
    Bildpunkt p;
    p.farbe = mische(ton(62, 42, 26), ton(134, 98, 62), n);
    p.farbe = p.farbe * (0.6f + 0.4f * spalt);
    p.hoehe = 0.1f + 0.75f * spalt * n + 0.1f;
    return p;
}

Bildpunkt ringe(float u, float v) {
    float x = u - 0.5f;
    float y = v - 0.5f;
    float eckig = std::max(std::fabs(x), std::fabs(y));
    float d = std::sqrt(x * x + y * y) + (wolken(u, v, 3, 3, 90) - 0.5f) * 0.09f;
    float ring = 0.5f + 0.5f * std::sin(d * 95.0f);
    Bildpunkt p;
    p.farbe = mische(ton(158, 116, 70), ton(208, 168, 114), ring);
    p.hoehe = 0.5f + ring * 0.12f;
    float rand = sanft(0.43f, 0.46f, eckig);
    Bildpunkt r = rinde(u, v);
    p.farbe = mische(p.farbe, r.farbe, rand);
    p.hoehe = mische(p.hoehe, 0.8f, rand);
    return p;
}

Bildpunkt laub(float u, float v) {
    Bildpunkt p;
    p.farbe = ton(24, 54, 20) * (0.8f + 0.5f * wolken(u, v, 6, 3, 101));
    p.hoehe = 0.1f;
    float oben = -1.0f;
    for (int i = 0; i < 110; ++i) {
        float hoch = streu(i, 4, 300);
        if (hoch < oben) continue;
        float dx = u - streu(i, 1, 300);
        float dy = v - streu(i, 2, 300);
        dx -= std::floor(dx + 0.5f);
        dy -= std::floor(dy + 0.5f);
        float d = streu(i, 3, 300) * TAU;
        float x = dx * std::cos(d) + dy * std::sin(d);
        float y = -dx * std::sin(d) + dy * std::cos(d);
        float lang = 0.085f + streu(i, 5, 300) * 0.035f;
        float breit = lang * 0.5f * (1.0f - (x / lang) * (x / lang));
        if (std::fabs(x) > lang || std::fabs(y) > breit) continue;
        oben = hoch;
        float ader = sanft(0.0f, 0.007f, std::fabs(y));
        float rand = sanft(0.0f, 0.012f, breit - std::fabs(y));
        p.farbe = mische(ton(38, 82, 28), ton(118, 168, 62), hoch * 0.8f + (y > 0.0f ? 0.16f : 0.0f)) *
                  ((0.82f + 0.18f * ader) * (0.72f + 0.28f * rand));
        p.hoehe = 0.2f + hoch * 0.7f;
    }
    return p;
}

float strecke(float px, float py, float ax, float ay, float bx, float by, float& t) {
    float dx = bx - ax;
    float dy = by - ay;
    t = klemme(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy + 1e-9f), 0.0f, 1.0f);
    float qx = ax + dx * t - px;
    float qy = ay + dy * t - py;
    return std::sqrt(qx * qx + qy * qy);
}

Bildpunkt laubwerk(float u, float v) {
    Bildpunkt p;
    p.farbe = ton(70, 122, 44);
    p.hoehe = 0.0f;
    float oben = -1.0f;
    for (int i = 0; i < 46; ++i) {
        float w = streu(i, 1, 200) * TAU;
        float r = std::sqrt(streu(i, 2, 200)) * 0.39f;
        float cx = 0.5f + std::cos(w) * r;
        float cy = 0.5f + std::sin(w) * r;
        float d = streu(i, 3, 200) * TAU;
        float x = (u - cx) * std::cos(d) + (v - cy) * std::sin(d);
        float y = -(u - cx) * std::sin(d) + (v - cy) * std::cos(d);
        float lang = 0.085f + streu(i, 5, 200) * 0.03f;
        float breit = lang * 0.5f * (1.0f - (x / lang) * (x / lang));
        if (std::fabs(x) > lang || std::fabs(y) > breit) continue;
        if (streu(i, 4, 200) < oben) continue;
        oben = streu(i, 4, 200);
        float ader = sanft(0.0f, 0.007f, std::fabs(y));
        p.farbe = mische(ton(44, 92, 30), ton(134, 182, 70), oben * 0.8f + (y > 0.0f ? 0.18f : 0.0f)) *
                  (0.82f + 0.18f * ader);
        p.hoehe = 1.0f;
    }
    return p;
}

Bildpunkt halme(float u, float v, bool trocken) {
    Bildpunkt p;
    p.farbe = trocken ? ton(172, 142, 84) : ton(92, 150, 50);
    p.hoehe = 0.0f;
    const int zahl = trocken ? 9 : 17;
    for (int i = 0; i < zahl; ++i) {
        float fuss = 0.5f + (streu(i, 1, 300) - 0.5f) * 0.62f;
        float neig = (streu(i, 2, 300) - 0.5f) * 0.75f;
        float hoch = 0.45f + streu(i, 3, 300) * 0.5f;
        float t = (1.0f - v) / hoch;
        if (t < 0.0f || t > 1.0f) continue;
        float x = fuss + neig * t * t * hoch;
        float breit = (trocken ? 0.012f : 0.026f) * (1.0f - t * t) + 0.002f;
        if (std::fabs(u - x) > breit) continue;
        float h = streu(i, 4, 300);
        p.farbe = trocken ? mische(ton(120, 94, 52), ton(214, 184, 116), t)
                          : mische(ton(58, 108, 32), mische(ton(122, 180, 62), ton(166, 204, 88), h), t);
        p.hoehe = 1.0f;
    }
    return p;
}

Bildpunkt blume(float u, float v, Vec3 blatt, Vec3 mitte) {
    Bildpunkt p = halme(u, v * 0.62f + 0.38f, false);
    if (v < 0.62f) p.hoehe = 0.0f;
    if (v < 0.62f) p.farbe = blatt;
    const float koepfe[3][2] = {{0.5f, 0.24f}, {0.27f, 0.42f}, {0.74f, 0.46f}};
    for (int k = 0; k < 3; ++k) {
        float t = 0.0f;
        float d = strecke(u, v, koepfe[k][0], koepfe[k][1], 0.5f, 1.0f, t);
        if (d < 0.013f) {
            p.farbe = ton(74, 128, 44);
            p.hoehe = 1.0f;
        }
    }
    for (int k = 0; k < 3; ++k) {
        float dx = u - koepfe[k][0];
        float dy = (v - koepfe[k][1]) * 1.2f;
        float r = std::sqrt(dx * dx + dy * dy);
        float w = std::atan2(dy, dx) + static_cast<float>(k);
        float weite = (k == 0 ? 0.17f : 0.13f) * (0.62f + 0.38f * std::fabs(std::cos(w * 2.5f)));
        if (r < weite) {
            p.farbe = blatt * (0.72f + 0.4f * r / weite);
            p.hoehe = 1.0f;
        }
        if (r < 0.042f) p.farbe = mitte;
    }
    return p;
}

Bildpunkt kaktus(float u, float v, bool oben) {
    Bildpunkt p;
    float n = wolken(u, v, 6, 3, 400);
    float x = oben ? std::atan2(v - 0.5f, u - 0.5f) / TAU * 12.0f : u * 5.0f;
    float rippe = 0.5f + 0.5f * std::cos((x - std::floor(x) - 0.5f) * TAU);
    p.farbe = mische(ton(38, 88, 34), ton(110, 168, 72), rippe * 0.75f + n * 0.25f);
    p.hoehe = 0.15f + rippe * 0.7f;
    if (!oben) {
        float y = v * 5.0f;
        float dx = (x - std::floor(x) - 0.5f) / 5.0f;
        float dy = (y - std::floor(y) - 0.5f) / 5.0f;
        if (std::sqrt(dx * dx + dy * dy) < 0.02f) p.farbe = ton(240, 228, 186);
    }
    return p;
}

Bildpunkt stern(float u, float v) {
    float x = u - 0.5f;
    float y = v - 0.5f;
    float r = std::sqrt(x * x + y * y);
    float w = std::atan2(y, x);
    float zacke = 0.19f + 0.15f * std::cos(w * 5.0f + PI * 0.5f);
    float drin = sanft(zacke + 0.02f, zacke - 0.03f, r);
    float n = wolken(u, v, 5, 4, 500);
    Zelle z = zellen(u, v, 5, 501);
    float kante = sanft(0.12f, 0.02f, z.zweit - z.nah);
    Bildpunkt p;
    p.farbe = mische(ton(52, 40, 96), ton(108, 86, 176), n) + ton(70, 60, 110) * kante;
    p.farbe = mische(p.farbe, mische(ton(255, 196, 70), ton(255, 244, 190), 1.0f - r * 3.0f), drin);
    p.hoehe = 0.4f + drin * 0.4f + z.wert * 0.15f;
    return p;
}

Bildpunkt malen(int kachel, float u, float v) {
    Bildpunkt p;
    switch (kachel) {
        case 0: return wiese(u, v);
        case 1: {
            p = erde(u, v);
            float kante = 0.2f + wolke(u, 0.0f, 12, 1, 5) * 0.16f + wolke(u, 0.0f, 32, 1, 6) * 0.12f;
            if (v < kante) {
                Bildpunkt g = wiese(u, v * 0.6f);
                p.farbe = g.farbe * (0.88f + 0.24f * v / kante);
                p.hoehe = 0.72f + g.hoehe * 0.28f;
            } else {
                p.farbe = p.farbe * (0.6f + 0.4f * sanft(0.0f, 0.1f, v - kante));
            }
            return p;
        }
        case 2: return erde(u, v);
        case 3: return fels(u, v, 11, ton(96, 98, 104), ton(162, 162, 162));
        case 4: {
            float welle = std::sin((v * 5.0f + wolken(u, v, 3, 2, 8) * 1.3f) * TAU);
            float korn = wolke(u, v, 64, 64, 9);
            p.farbe = mische(ton(206, 178, 124), ton(240, 218, 168), 0.45f + welle * 0.16f + korn * 0.3f);
            p.hoehe = 0.4f + welle * 0.16f + korn * 0.16f;
            return p;
        }
        case 5:
            p.farbe = ton(48, 116, 180);
            return p;
        case 6: return rinde(u, v);
        case 7: return ringe(u, v);
        case 8: return laub(u, v);
        case 9: {
            float n = wolken(u, v, 5, 4, 15);
            p.farbe = mische(ton(214, 226, 244), ton(252, 253, 255), n);
            p.hoehe = 0.3f + n * 0.5f;
            return p;
        }
        case 10: return bretter(u, v);
        case 11: {
            float rand = std::min(std::min(u, 1.0f - u), std::min(v, 1.0f - v));
            p.farbe = ton(212, 238, 246);
            p.hoehe = rand < 0.055f ? 1.0f : 0.0f;
            float schraeg = u + v;
            if (rand > 0.13f && ((schraeg > 0.62f && schraeg < 0.68f) || (schraeg > 0.74f && schraeg < 0.76f))) {
                p.hoehe = 1.0f;
            }
            return p;
        }
        case 12: return steine(u, v);
        case 13: return ziegel(u, v);
        case 14: return kaktus(u, v, false);
        case 15: return kaktus(u, v, true);
        case 16: {
            p = fels(u, v, 23, ton(196, 164, 108), ton(236, 210, 156));
            float fy = v * 3.0f - std::floor(v * 3.0f);
            float fuge = sanft(0.02f, 0.09f, std::min(fy, 1.0f - fy));
            p.farbe = p.farbe * (0.7f + 0.3f * fuge);
            p.hoehe = p.hoehe * 0.4f + fuge * 0.5f;
            return p;
        }
        case 17: {
            float x = u - 0.5f;
            float y = v - 0.5f;
            float r = std::sqrt(x * x + y * y);
            float dreh = 0.5f + 0.5f * std::sin(std::atan2(y, x) * 3.0f + r * 22.0f);
            float n = wolken(u, v, 6, 3, 600);
            p.farbe = mische(ton(8, 44, 44), ton(20, 104, 92), n);
            float drin = sanft(0.42f, 0.36f, r);
            p.farbe = mische(p.farbe, mische(ton(22, 138, 118), ton(150, 250, 214), dreh * (1.0f - r)), drin);
            p.hoehe = 0.3f + drin * 0.5f;
            return p;
        }
        case 18: {
            float x = u * 4.0f - std::floor(u * 4.0f);
            float rolle = std::sqrt(std::max(0.0f, 1.0f - (x * 2.0f - 1.0f) * (x * 2.0f - 1.0f)));
            p.farbe = mische(ton(110, 22, 14), ton(214, 62, 40), rolle);
            p.hoehe = 0.1f + rolle * 0.7f;
            if (v > 0.3f && v < 0.7f) {
                p.farbe = ton(238, 228, 206) * (0.9f + 0.1f * wolken(u, v, 8, 2, 4));
                p.hoehe = 0.85f;
                const char* zeichen[5] = {"11101001111", "01001101010", "01001011010", "01001001010",
                                          "01001001010"};
                int zx = static_cast<int>(std::floor((u - 0.16f) / 0.062f));
                int zy = static_cast<int>(std::floor((v - 0.37f) / 0.052f));
                if (zx >= 0 && zx < 11 && zy >= 0 && zy < 5 && zeichen[zy][zx] == '1') p.farbe = ton(40, 30, 30);
            }
            return p;
        }
        case 19: {
            float x = u * 4.0f - std::floor(u * 4.0f) - 0.5f;
            float y = v * 4.0f - std::floor(v * 4.0f) - 0.5f;
            float r = std::sqrt(x * x + y * y);
            p.farbe = r < 0.44f ? ton(202, 56, 36) : ton(78, 24, 18);
            p.hoehe = r < 0.44f ? 0.8f : 0.1f;
            if (r < 0.1f) p.farbe = ton(60, 52, 46);
            return p;
        }
        case 20: return stern(u, v);
        case LAUBWERK: return laubwerk(u, v);
        case HALME: return halme(u, v, false);
        case BLUME_ROT: return blume(u, v, ton(222, 66, 58), ton(252, 214, 92));
        case BLUME_GELB: return blume(u, v, ton(250, 208, 66), ton(214, 122, 36));
        case DISTEL: return halme(u, v, true);
        case BLUME_BLAU: return blume(u, v, ton(118, 112, 226), ton(252, 236, 160));
        default: return p;
    }
}

}

Atlas::~Atlas() { freigeben(); }

bool Atlas::erstellen() {
    freigeben();
    using PfnBild3 = void(APIENTRY*)(GLenum, GLint, GLint, GLsizei, GLsizei, GLsizei, GLint, GLenum, GLenum,
                                     const void*);
    PfnBild3 bild3 = reinterpret_cast<PfnBild3>(wglGetProcAddress("glTexImage3D"));
    if (!bild3) return false;
    std::vector<unsigned char> bild(static_cast<size_t>(KACHELN) * KACHEL * KACHEL * 4, 0);
    size_t i = 0;
    for (int kachel = 0; kachel < KACHELN; ++kachel) {
        for (int y = 0; y < KACHEL; ++y) {
            for (int x = 0; x < KACHEL; ++x) {
                Bildpunkt p = malen(kachel, (static_cast<float>(x) + 0.5f) / KACHEL,
                                    (static_cast<float>(y) + 0.5f) / KACHEL);
                const float werte[4] = {p.farbe.x, p.farbe.y, p.farbe.z, p.hoehe};
                for (float wert : werte) {
                    bild[i++] = static_cast<unsigned char>(klemme(wert, 0.0f, 1.0f) * 255.0f + 0.5f);
                }
            }
        }
    }
    glGenTextures(1, &textur);
    glBindTexture(GL_TEXTURE_2D_ARRAY, textur);
    glPixelStorei(GL_UNPACK_ALIGNMENT, 1);
    bild3(GL_TEXTURE_2D_ARRAY, 0, GL_SRGB8_ALPHA8, KACHEL, KACHEL, KACHELN, 0, GL_RGBA, GL_UNSIGNED_BYTE,
          bild.data());
    glGenerateMipmap(GL_TEXTURE_2D_ARRAY);
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D_ARRAY, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    GLfloat scharf = 1.0f;
    glGetFloatv(0x84FF, &scharf);
    if (glGetError() == GL_NO_ERROR) glTexParameterf(GL_TEXTURE_2D_ARRAY, 0x84FE, std::min(scharf, 8.0f));
    glBindTexture(GL_TEXTURE_2D_ARRAY, 0);
    return textur != 0;
}

void Atlas::freigeben() {
    if (textur) {
        glDeleteTextures(1, &textur);
        textur = 0;
    }
}

}
