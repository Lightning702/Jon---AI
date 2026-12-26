#include "StarInfall.hpp"

#include "../engine/math/Scalar.hpp"

#include <cmath>

namespace sf {
namespace {

constexpr f64 kStarRadius = 1.5;
constexpr f64 kTidalRadius = 24.0;
constexpr f64 kLaunchRadius = 44.0;
constexpr f64 kLifetime = 1500.0;

DVec3 pullAt(const DVec3& position) {
    const f64 distance = maxValue(length(position), 2.05);
    const f64 reduced = distance - 2.0;
    return position * (-1.0 / (reduced * reduced * distance));
}

}

void StarInfall::launch(const DVec3& observerRadii, f64 orbitSense) {
    DVec3 flat(observerRadii.x, 0.0, observerRadii.z);
    if (length(flat) < 1.0e-3) flat = DVec3(1.0, 0.0, 0.0);
    const DVec3 forward = normalize(flat);
    const DVec3 side(-forward.z, 0.0, forward.x);
    const f64 sense = orbitSense < 0.0 ? -1.0 : 1.0;
    const DVec3 start = side * (kLaunchRadius * -0.62 * sense) + forward * (kLaunchRadius * -0.10) +
                        DVec3(0.0, 10.0, 0.0);
    const DVec3 inward = normalize(start) * -1.0;
    const DVec3 tangent = normalize(DVec3(-start.z, 0.0, start.x)) * sense;
    const f64 speed = std::sqrt(2.0 / (length(start) - 2.0)) * 0.98;
    const DVec3 velocity = inward * (speed * 0.866) + tangent * (speed * 0.50);

    for (u32 index = 0; index < kParcels; ++index) {
        const f64 share = (static_cast<f64>(index) + 0.5) / static_cast<f64>(kParcels);
        const f64 along = 1.0 - 2.0 * share;
        const f64 ring = std::sqrt(maxValue(1.0 - along * along, 0.0)) * 0.18;
        const f64 turn = 2.39996322973 * static_cast<f64>(index);
        StarParcel& parcel = stream[index];
        parcel.position = start + (inward * along + tangent * (ring * std::cos(turn)) + DVec3(0.0, ring * std::sin(turn), 0.0)) *
                                      (kStarRadius * 0.55);
        parcel.velocity = velocity;
        parcel.radius = kStarRadius;
        parcel.temperature = 6200.0;
        parcel.light = 1.0;
        parcel.swallowed = false;
    }
    running = true;
    tidal = false;
    age = 0.0;
}

void StarInfall::clear() {
    running = false;
    tidal = false;
    age = 0.0;
}

DVec3 StarInfall::center() const {
    DVec3 sum = DVec3::zero();
    f64 count = 0.0;
    for (const StarParcel& parcel : stream) {
        if (parcel.swallowed) continue;
        sum += parcel.position;
        count += 1.0;
    }
    return count > 0.0 ? sum / count : DVec3::zero();
}

f64 StarInfall::boundingRadius() const {
    const DVec3 middle = center();
    f64 widest = 0.0;
    for (const StarParcel& parcel : stream) {
        if (parcel.swallowed) continue;
        widest = maxValue(widest, length(parcel.position - middle) + parcel.radius * 2.6);
    }
    return widest;
}

f64 StarInfall::stretch() const {
    const DVec3 middle = center();
    f64 widest = 0.0;
    for (const StarParcel& parcel : stream) {
        if (!parcel.swallowed) widest = maxValue(widest, length(parcel.position - middle));
    }
    return 1.0 + widest / kStarRadius;
}

u32 StarInfall::swallowedCount() const {
    u32 count = 0;
    for (const StarParcel& parcel : stream) count += parcel.swallowed ? 1u : 0u;
    return count;
}

void StarInfall::update(f64 geometricTime, f64 horizonRadii) {
    flareLevel *= std::exp(-geometricTime / 160.0);
    if (!running) return;
    f64 remaining = clampValue(geometricTime, 0.0, 12.0);
    while (remaining > 0.0) {
        const f64 step = minValue(remaining, 0.05);
        remaining -= step;
        age += step;
        const DVec3 middle = center();
        const f64 distance = length(middle);
        if (!tidal && distance < kTidalRadius) {
            tidal = true;
            for (StarParcel& parcel : stream) parcel.velocity += (parcel.position - middle) * 0.026;
        }

        const DVec3 bodyPull = pullAt(middle);
        for (StarParcel& parcel : stream) {
            if (parcel.swallowed) continue;
            const DVec3 pull = tidal ? pullAt(parcel.position) : bodyPull;
            parcel.velocity += pull * step;
            const f64 speed = length(parcel.velocity);
            if (speed > 0.94) parcel.velocity = parcel.velocity * (0.94 / speed);
            if (tidal) {
                const f64 here = length(parcel.position);
                const f64 drag = here < 18.0 ? 0.006 * (18.0 - here) / 18.0 : 0.0;
                parcel.velocity = parcel.velocity * (1.0 - drag * step);
                parcel.velocity.y -= parcel.position.y * 0.0016 * step;
            }
            parcel.position += parcel.velocity * step;
            const f64 here = length(parcel.position);
            if (tidal) {
                parcel.radius = maxValue(parcel.radius - 0.0055 * step, 0.85);
                const f64 heat = 4700.0 + 7500.0 * std::pow(clampValue(1.0 - here / 26.0, 0.0, 1.0), 1.4);
                parcel.temperature = maxValue(parcel.temperature * (1.0 - 0.0006 * step), heat);
                parcel.light = maxValue(parcel.light * (1.0 - 0.0016 * step), 0.0);
            }
            if (here < horizonRadii * 1.08) {
                parcel.swallowed = true;
                flareLevel = minValue(flareLevel + 0.13, 2.4);
            }
        }
    }
    if (swallowedCount() >= kParcels || age > kLifetime) running = false;
}

}
