#pragma once

#include <string>
#include <unordered_map>

#include "fw/Mathe.hpp"
#include "fw/Netz.hpp"

namespace blockwelt {

struct Modellteil {
    fw::Netz netz;
    fw::Vec3 angel;
};

class Modelle {
public:
    bool laden(const std::string& pfad, bool hochladen = true);
    void freigeben();
    const Modellteil* teil(const std::string& name) const;
    size_t zahl() const { return teile.size(); }

private:
    std::unordered_map<std::string, Modellteil> teile;
};

}
