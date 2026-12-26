#include "Font.h"
#include "../core/Log.h"
#include <windows.h>

using namespace em;

namespace echo {

namespace {

const int ERSTES = 32;
const int SPALTEN = 16;
const int ZEILEN = 14;
const int FAKTOR = 3;
const float STREUUNG = 5.0f;

void abstand(std::vector<float>& f, int n) {
    std::vector<float> z((size_t)n + 1), d((size_t)n);
    std::vector<int> v((size_t)n);
    auto reihe = [&](int start, int schritt) {
        int k = 0;
        v[0] = 0;
        z[0] = -1e20f;
        z[1] = 1e20f;
        for (int q = 1; q < n; q++) {
            float s;
            while (true) {
                int p = v[(size_t)k];
                s = ((f[(size_t)(start + q * schritt)] + (float)(q * q)) - (f[(size_t)(start + p * schritt)] + (float)(p * p))) / (float)(2 * q - 2 * p);
                if (s > z[(size_t)k] || k == 0) break;
                k--;
            }
            if (s <= z[(size_t)k]) s = z[(size_t)k];
            k++;
            v[(size_t)k] = q;
            z[(size_t)k] = s;
            z[(size_t)k + 1] = 1e20f;
        }
        k = 0;
        for (int q = 0; q < n; q++) {
            while (z[(size_t)k + 1] < (float)q) k++;
            float e = (float)(q - v[(size_t)k]);
            d[(size_t)q] = e * e + f[(size_t)(start + v[(size_t)k] * schritt)];
        }
        for (int q = 0; q < n; q++) f[(size_t)(start + q * schritt)] = d[(size_t)q];
    };
    for (int x = 0; x < n; x++) reihe(x, n);
    for (int y = 0; y < n; y++) reihe(y * n, 1);
}

std::string latein(const std::string& s) {
    std::string aus;
    aus.reserve(s.size());
    for (size_t i = 0; i < s.size(); i++) {
        unsigned char c = (unsigned char)s[i];
        unsigned char d = i + 1 < s.size() ? (unsigned char)s[i + 1] : 0;
        if ((c == 0xC2 || c == 0xC3) && d >= 0x80 && d < 0xC0) {
            aus.push_back((char)(c == 0xC2 ? d : d + 0x40));
            i++;
        } else if (c == 0xE2 && d == 0x80 && i + 2 < s.size()) {
            unsigned char e = (unsigned char)s[i + 2];
            char z = '-';
            if (e == 0x93) z = (char)0x96;
            else if (e == 0x94) z = (char)0x97;
            else if (e == 0x9E) z = (char)0x84;
            else if (e == 0x9C) z = (char)0x93;
            else if (e == 0x9D) z = (char)0x94;
            else if (e == 0xA6) z = (char)0x85;
            else if (e == 0x99) z = (char)0x92;
            else if (e == 0xBA) z = (char)0x9B;
            else if (e == 0xB9) z = (char)0x8B;
            aus.push_back(z);
            i += 2;
        } else {
            aus.push_back((char)c);
        }
    }
    return aus;
}

}

std::string Font::decode(const std::string& s) { return latein(s); }

void Font::build(int cellSize) {
    cell = std::max(cellSize, 112);
    const int n = cell * FAKTOR;
    const int texW = SPALTEN * cell, texH = ZEILEN * cell;

    Image img;
    img.allocate(texW, texH, 1);
    std::fill(img.data.begin(), img.data.end(), (u8)0);

    HDC dc = CreateCompatibleDC(nullptr);
    BITMAPINFO bi = {};
    bi.bmiHeader.biSize = sizeof(BITMAPINFOHEADER);
    bi.bmiHeader.biWidth = n;
    bi.bmiHeader.biHeight = -n;
    bi.bmiHeader.biPlanes = 1;
    bi.bmiHeader.biBitCount = 32;
    void* roh = nullptr;
    HBITMAP bild = CreateDIBSection(dc, &bi, DIB_RGB_COLORS, &roh, nullptr, 0);
    HGDIOBJ altBild = SelectObject(dc, bild);
    const float em = (float)n * 0.62f;
    HFONT schrift = CreateFontW(-(int)em, 0, 0, 0, FW_SEMIBOLD, FALSE, FALSE, FALSE, DEFAULT_CHARSET, OUT_TT_PRECIS,
                                CLIP_DEFAULT_PRECIS, ANTIALIASED_QUALITY, DEFAULT_PITCH | FF_SWISS, L"Segoe UI");
    HGDIOBJ altSchrift = SelectObject(dc, schrift);
    SetTextColor(dc, RGB(255, 255, 255));
    SetBkMode(dc, TRANSPARENT);
    SetTextAlign(dc, TA_BASELINE | TA_LEFT);

    const float grundlinie = (float)n * 0.70f;
    const float rand = (float)n * 0.12f;
    const float mass = 1.02f / em;
    const float versal = 0.70f * em;
    const float oben = grundlinie - versal;

    int zahl = 0;
    std::vector<float> innen((size_t)(n * n)), aussen((size_t)(n * n));
    for (int code = ERSTES; code < 256; code++) {
        Glyph& g = glyphs[code];
        g = Glyph();
        char c = (char)code;
        wchar_t w = 0;
        if (MultiByteToWideChar(1252, 0, &c, 1, &w, 1) != 1) continue;
        SIZE gr = {};
        GetTextExtentPoint32W(dc, &w, 1, &gr);
        g.advance = (float)gr.cx * mass;
        if (code == 32 || code == 160 || w < 32) { g.empty = true; continue; }

        std::memset(roh, 0, (size_t)n * n * 4);
        TextOutW(dc, (int)rand, (int)grundlinie, &w, 1);
        GdiFlush();
        const u8* px = (const u8*)roh;
        for (int i = 0; i < n * n; i++) {
            bool an = px[i * 4 + 1] > 127;
            innen[(size_t)i] = an ? 1e12f : 0.0f;
            aussen[(size_t)i] = an ? 0.0f : 1e12f;
        }
        abstand(innen, n);
        abstand(aussen, n);

        int cx = (code - ERSTES) % SPALTEN, cy = (code - ERSTES) / SPALTEN;
        for (int y = 0; y < cell; y++)
            for (int x = 0; x < cell; x++) {
                size_t i = (size_t)((y * FAKTOR + FAKTOR / 2) * n + x * FAKTOR + FAKTOR / 2);
                float d = (std::sqrt(innen[i]) - std::sqrt(aussen[i])) / FAKTOR;
                float v = clampf(0.5f + d / (2.0f * STREUUNG), 0.0f, 1.0f);
                img.data[(size_t)((cy * cell + y) * texW + cx * cell + x)] = (u8)(v * 255.0f);
            }
        g.u0 = (cx * cell + 0.5f) / texW;
        g.v0 = (cy * cell + 0.5f) / texH;
        g.u1 = ((cx + 1) * cell - 0.5f) / texW;
        g.v1 = ((cy + 1) * cell - 0.5f) / texH;
        g.width = (float)n * mass;
        g.height = (float)n * mass;
        g.xOffset = -rand * mass;
        g.yOffset = 0.13f - oben * mass;
        g.empty = false;
        zahl++;
    }

    SelectObject(dc, altSchrift);
    DeleteObject(schrift);
    SelectObject(dc, altBild);
    DeleteObject(bild);
    DeleteDC(dc);

    atlas = makeTexture2D(img, false, false, GL_CLAMP_TO_EDGE);
    glBindTexture(GL_TEXTURE_2D, atlas->id());
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glBindTexture(GL_TEXTURE_2D, 0);
    LOG_INFO("Schrift gebaut %dx%d (%d Zeichen)", texW, texH, zahl);
}

void Font::destroy() { atlas.reset(); }

const Glyph& Font::glyph(char c) const { return glyphs[(unsigned char)c]; }

float Font::measure(const std::string& roh, float size, float tracking) const {
    float w = 0.0f;
    for (char c : latein(roh)) w += glyph(c).advance * size + tracking;
    return w;
}

std::vector<std::string> Font::wrap(const std::string& roh, float size, float maxWidth, float tracking) const {
    std::vector<std::string> lines;
    std::string current, word;
    auto flushWord = [&]() {
        if (word.empty()) return;
        std::string test = current.empty() ? word : current + " " + word;
        if (measure(test, size, tracking) > maxWidth && !current.empty()) {
            lines.push_back(current);
            current = word;
        } else {
            current = test;
        }
        word.clear();
    };
    for (char c : latein(roh)) {
        if (c == '\n') {
            flushWord();
            lines.push_back(current);
            current.clear();
        } else if (c == ' ') {
            flushWord();
        } else {
            word.push_back(c);
        }
    }
    flushWord();
    if (!current.empty()) lines.push_back(current);
    return lines;
}

}
