#pragma once

#include "../engine/core/Types.hpp"
#include "../engine/math/DVec3.hpp"

#include <array>

namespace sf {

struct StarParcel {
    DVec3 position;
    DVec3 velocity;
    f64 radius = 1.0;
    f64 temperature = 6000.0;
    f64 light = 1.0;
    bool swallowed = false;
};

class StarInfall {
public:
    static constexpr u32 kParcels = 18;

    void launch(const DVec3& observerRadii, f64 orbitSense);
    void update(f64 geometricTime, f64 horizonRadii);
    void clear();

    bool active() const { return running; }
    bool torn() const { return tidal; }
    u32 swallowedCount() const;
    f64 flare() const { return flareLevel; }
    f64 stretch() const;
    DVec3 center() const;
    f64 boundingRadius() const;
    const std::array<StarParcel, kParcels>& parcels() const { return stream; }

private:
    std::array<StarParcel, kParcels> stream;
    bool running = false;
    bool tidal = false;
    f64 age = 0.0;
    f64 flareLevel = 0.0;
};

}
