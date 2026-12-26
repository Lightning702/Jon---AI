#include "Modell.h"
#include "../core/FileSystem.h"
#include "../core/Log.h"

#include <cstring>

using namespace em;

namespace echo {

namespace {

const int kMaterials[7] = {
    MAT_MODELL_GLATT, MAT_MODELL_STOFF, MAT_MODELL_HOLZ, MAT_MODELL_STEIN,
    MAT_MODELL_LAUB, MAT_MODELL_METALL, MAT_MODELL_LICHT
};

struct Reader {
    const u8* data = nullptr;
    size_t size = 0;
    size_t at = 0;
    bool ok = true;

    bool take(void* out, size_t n) {
        if (!ok || n > size - at) { ok = false; return false; }
        std::memcpy(out, data + at, n);
        at += n;
        return true;
    }

    u32 u() { u32 v = 0; take(&v, 4); return v; }
    float f() { float v = 0; take(&v, 4); return v; }
};

struct Packed {
    float p[3];
    i8 n[3];
    u8 axis;
    u8 c[4];
};

}

bool ModellBuch::load(const std::string& relative) {
    clear();
    std::vector<u8> bytes;
    if (!fs::readBinary(fs::resolve(relative), bytes) || bytes.size() < 8 || std::memcmp(bytes.data(), "FWM2", 4) != 0) {
        LOG_WARN("Model file missing: %s", relative.c_str());
        return false;
    }

    Reader r{ bytes.data(), bytes.size(), 4, true };
    u32 total = r.u();
    for (u32 i = 0; i < total && r.ok; i++) {
        Part part;
        u16 len = 0;
        r.take(&len, 2);
        if (len > 200) { r.ok = false; break; }
        part.name.resize(len);
        r.take(part.name.data(), len);
        part.pivot.x = r.f();
        part.pivot.y = r.f();
        part.pivot.z = r.f();
        u32 nv = r.u(), ni = r.u(), ns = r.u();
        if (!r.ok || nv > 4000000 || ni > 12000000 || ns > 16) { r.ok = false; break; }

        for (u32 s = 0; s < ns; s++) {
            SubMesh sm;
            u32 kind = r.u();
            sm.indexOffset = r.u();
            sm.indexCount = r.u();
            sm.material = kMaterials[kind < 7 ? kind : 0];
            if ((u64)sm.indexOffset + sm.indexCount > ni) r.ok = false;
            part.subs.push_back(sm);
        }

        std::vector<Packed> raw(nv);
        r.take(raw.data(), sizeof(Packed) * nv);
        part.indices.resize(ni);
        r.take(part.indices.data(), sizeof(u32) * ni);
        if (!r.ok) break;

        part.verts.resize(nv);
        for (u32 v = 0; v < nv; v++) {
            const Packed& q = raw[v];
            Vertex& o = part.verts[v];
            o.pos = Vec3(q.p[0], q.p[1], q.p[2]);
            o.normal = normalize(Vec3(q.n[0] / 127.0f, q.n[1] / 127.0f, q.n[2] / 127.0f + 1e-5f));
            if (q.axis == 0) { o.uv = Vec2(o.pos.z, o.pos.y); o.tangent = Vec4(0, 0, 1, 1); }
            else if (q.axis == 1) { o.uv = Vec2(o.pos.x, o.pos.z); o.tangent = Vec4(1, 0, 0, 1); }
            else { o.uv = Vec2(o.pos.x, o.pos.y); o.tangent = Vec4(1, 0, 0, 1); }
            float shade = 0.42f + 0.58f * (q.c[3] / 255.0f);
            for (int k = 0; k < 3; k++) o.color[k] = (u8)clampf(q.c[k] * shade + 0.5f, 0.0f, 255.0f);
            o.color[3] = 255;
        }

        for (u32 idx : part.indices) if (idx >= nv) r.ok = false;
        if (!r.ok) break;
        for (SubMesh& sm : part.subs) {
            for (u32 k = 0; k < sm.indexCount; k++) sm.bounds.expand(part.verts[part.indices[sm.indexOffset + k]].pos);
        }
        parts.push_back(std::move(part));
    }

    if (!r.ok) {
        LOG_WARN("Model file damaged: %s", relative.c_str());
        clear();
        return false;
    }
    LOG_INFO("Models loaded: %s (%d parts)", relative.c_str(), (int)parts.size());
    return true;
}

void ModellBuch::clear() {
    parts.clear();
    parts.shrink_to_fit();
}

const ModellBuch::Part* ModellBuch::find(const std::string& name) const {
    for (const Part& p : parts) if (p.name == name) return &p;
    return nullptr;
}

bool ModellBuch::fill(const std::string& name, Mesh& out) const {
    const Part* p = find(name);
    if (!p) return false;
    out.upload(p->verts, p->indices, p->subs);
    return out.valid();
}

Vec3 ModellBuch::pivot(const std::string& name) const {
    const Part* p = find(name);
    return p ? p->pivot : Vec3(0, 0, 0);
}

}
