#pragma once

#include "Mesh.h"
#include "Material.h"

namespace echo {

class ModellBuch {
public:
    bool load(const std::string& relative);
    void clear();
    bool has(const std::string& name) const { return find(name) != nullptr; }
    bool fill(const std::string& name, Mesh& out) const;
    em::Vec3 pivot(const std::string& name) const;
    int count() const { return (int)parts.size(); }

private:
    struct Part {
        std::string name;
        em::Vec3 pivot;
        std::vector<Vertex> verts;
        std::vector<u32> indices;
        std::vector<SubMesh> subs;
    };

    const Part* find(const std::string& name) const;

    std::vector<Part> parts;
};

}
