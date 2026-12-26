#pragma once

#include "../engine/core/Types.hpp"

#include <string>
#include <vector>

namespace sf {

struct ResearchState {
    f64 radiusRadii = 40.0;
    f64 inclinationDegrees = 90.0;
    f64 timeDilation = 1.0;
    f64 spin = 0.9;
    f64 massSolar = 1.0e6;
    f64 jetStrength = 0.0;
    f64 starStretch = 0.0;
    u32 starSwallowed = 0;
    u32 presetIndex = 0;
    bool starTorn = false;
    bool photographed = false;
};

struct ResearchGoal {
    const char* identifier;
    const char* title;
    const char* task;
    const char* insight;
};

class Research {
public:
    static const std::vector<ResearchGoal>& goals();

    void load(const std::string& path);
    void setStorage(const std::string& path) { storage = path; }
    i32 examine(const ResearchState& state, f64 stepSeconds);

    bool solved(u32 index) const { return index < done.size() && done[index]; }
    u32 solvedCount() const;
    f64 progress(u32 index) const { return index < held.size() ? held[index] : 0.0; }
    const char* rank() const;
    std::string serialize() const;
    void restore(const std::string& text);

private:
    bool fulfilled(u32 index, const ResearchState& state) const;
    void save() const;

    std::vector<bool> done = std::vector<bool>(12, false);
    std::vector<f64> held = std::vector<f64>(12, 0.0);
    u32 visited = 0;
    std::string storage;
};

}
