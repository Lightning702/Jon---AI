#include "BlackHolePass.hpp"

#include "../../sim/BlackHoleModel.hpp"
#include "../core/Log.hpp"
#include "SkyCommon.hpp"

#include <cmath>
#include <string>
#include <vector>

namespace sf {
namespace {

const char* const kBlackHoleFragmentBody = R"GLSL(
in vec2 vScreenUv;
out vec4 fragColor;

uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform vec3 uCameraPosition;
uniform float uTanHalfFieldOfView;
uniform float uAspectRatio;
uniform float uSpin;
uniform float uDiskInnerRadius;
uniform float uDiskOuterRadius;
uniform float uDiskInnerTemperature;
uniform float uDiskThickness;
uniform float uDiskOpacity;
uniform float uDiskBrightness;
uniform float uJetStrength;
uniform float uAccretionRate;
uniform float uTime;
uniform float uExposure;
uniform float uStepFraction;
uniform int uMaximumSteps;
uniform int uIntegratorOrder;
uniform int uSkyDetail;
uniform vec2 uPixelJitter;
uniform float uSampleOffset;
uniform float uCinematic;
uniform float uFlare;
uniform float uSkyBrightness;
uniform int uGasSamples;
uniform sampler2D uTurbulence;
uniform sampler2D uTemperatureProfile;
uniform int uStarCount;
uniform vec4 uStarShell;
uniform vec4 uStarParcel[18];
uniform vec2 uStarLight[18];


float horizonRadiusOf(float spin) {
    return 1.0 + sqrt(max(1.0 - spin * spin, 0.0));
}

vec3 boyerLindquistToCartesian(float radius, float theta, float phi, float spin) {
    float oblate = sqrt(radius * radius + spin * spin);
    float sinTheta = sin(theta);
    return vec3(oblate * sinTheta * cos(phi), radius * cos(theta), oblate * sinTheta * sin(phi));
}

void geodesicDerivatives(float radius, float theta, float momentumRadial, float momentumPolar,
                         float energy, float angularMomentum, float spin,
                         out float derivativeRadius, out float derivativeTheta, out float derivativePhi,
                         out float derivativeMomentumRadial, out float derivativeMomentumPolar) {
    float spinSquared = spin * spin;
    float delta = radius * radius - 2.0 * radius + spinSquared;
    float safeDelta = abs(delta) < 1.0e-5 ? (delta >= 0.0 ? 1.0e-5 : -1.0e-5) : delta;
    float sinTheta = sin(theta);
    float absoluteSine = max(abs(sinTheta), 1.0e-4);
    float signedSine = sinTheta < 0.0 ? -absoluteSine : absoluteSine;
    float cosTheta = cos(theta);

    float radialPotential = (radius * radius + spinSquared) * energy - spin * angularMomentum;
    float radialPotentialDerivative = 2.0 * radius * energy;
    float deltaDerivative = 2.0 * radius - 2.0;

    float polarTerm = angularMomentum / signedSine - spin * energy * signedSine;
    float polarTermDerivative = -angularMomentum * cosTheta / (signedSine * signedSine) - spin * energy * cosTheta;

    derivativeRadius = safeDelta * momentumRadial;
    derivativeTheta = momentumPolar;
    derivativePhi = spin * radialPotential / safeDelta + angularMomentum / (signedSine * signedSine) - spin * energy;

    float potentialQuotientDerivative =
        (2.0 * radialPotential * radialPotentialDerivative * safeDelta - radialPotential * radialPotential * deltaDerivative) /
        (safeDelta * safeDelta);
    derivativeMomentumRadial = -0.5 * (deltaDerivative * momentumRadial * momentumRadial - potentialQuotientDerivative);
    derivativeMomentumPolar = -polarTerm * polarTermDerivative;
}

float interleavedNoise(vec2 pixel) {
    return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
}

float gasStructure(float radius, float phi, float layer, float orbitalRate) {
    const float cycle = 74.0;
    float logRadius = log(max(radius, 1.0));
    float phase = uTime / cycle;
    float firstAge = fract(phase);
    float secondAge = fract(phase + 0.5);
    float firstWeight = 1.0 - abs(2.0 * firstAge - 1.0);
    float secondWeight = 1.0 - firstWeight;
    float firstTurn = (phi - orbitalRate * (firstAge + 0.45) * cycle) * 0.15915494 + floor(phase) * 0.317;
    float secondTurn = (phi - orbitalRate * (secondAge + 0.45) * cycle) * 0.15915494 + floor(phase + 0.5) * 0.317 + 0.47;
    float rise = logRadius * 0.62 + layer * 0.021;

    vec2 firstCoarse = textureLod(uTurbulence, vec2(firstTurn, rise), 0.0).rg;
    vec2 secondCoarse = textureLod(uTurbulence, vec2(secondTurn, rise), 0.0).rg;
    vec2 firstFine = textureLod(uTurbulence, vec2(firstTurn * 3.0 + 0.13, rise * 3.7 + layer * 0.05), 0.0).rg;
    vec2 secondFine = textureLod(uTurbulence, vec2(secondTurn * 3.0 + 0.13, rise * 3.7 + layer * 0.05), 0.0).rg;

    float first = firstCoarse.r * 0.62 + firstCoarse.g * 0.24 + (firstFine.g - 0.5) * 0.34;
    float second = secondCoarse.r * 0.62 + secondCoarse.g * 0.24 + (secondFine.g - 0.5) * 0.34;
    float gain = 1.0 / sqrt(max(firstWeight * firstWeight + secondWeight * secondWeight, 0.25));
    return 0.43 + ((first - 0.43) * firstWeight + (second - 0.43) * secondWeight) * gain;
}

void gatherGas(vec3 position, float radius, float phi, float pathLength, float energy, float angularMomentum,
               float spin, float diskInner, inout vec3 accumulated, inout float transmittance) {
    float height = uDiskThickness * radius;
    float layer = position.y / max(height, 1.0e-4);
    if (abs(layer) > 3.2) return;
    if (radius < diskInner * 0.72 || radius > uDiskOuterRadius * 1.18) return;

    float root = sqrt(radius);
    float orbitalRate = 1.0 / (radius * root + spin);
    float structure = gasStructure(radius, phi, layer, orbitalRate);
    float innerFade = smoothstep(diskInner * 0.86, diskInner * 1.22, radius);
    float roughRadius = radius * (1.0 + (structure - 0.45) * 0.55);
    float outerFade = 1.0 - smoothstep(uDiskOuterRadius * 0.46, uDiskOuterRadius * 1.02, roughRadius);
    float clumps = 1.7 * pow(clamp(structure * 2.5 - 0.62, 0.0, 1.8), 2.0);
    float profile = exp(-0.5 * layer * layer);
    float supply = 0.75 + 1.15 * sqrt(max(uAccretionRate, 0.0));
    float density = profile * innerFade * outerFade * (0.05 + clumps) * supply * uDiskOpacity;
    float opticalStep = density * pathLength * 1.9 / max(height, 1.0e-4);
    if (opticalStep < 1.0e-5) return;

    float orbitalDenominator = max(1.0 - 3.0 / radius + 2.0 * spin / (radius * root), 0.03);
    float inverseRoot = 1.0 / sqrt(orbitalDenominator);
    float orbitTime = (1.0 + spin / (radius * root)) * inverseRoot;
    float orbitAzimuth = inverseRoot / (radius * root);
    float shift = 1.0 / max(energy * orbitTime - angularMomentum * orbitAzimuth, 0.08);

    float profileCoordinate = clamp((radius - diskInner) / max(uDiskOuterRadius * 1.2 - diskInner, 0.1), 0.0, 1.0);
    float relativeTemperature = max(textureLod(uTemperatureProfile, vec2(sqrt(profileCoordinate), 0.5), 0.0).r, 0.10);
    float supplyHeat = pow(max(uAccretionRate, 1.0e-3), 0.12);

    vec3 glow;
    if (uCinematic > 0.5) {
        float softShift = mix(1.0, shift, 0.52);
        float kelvin = uDiskInnerTemperature * relativeTemperature * supplyHeat * softShift * 0.62 *
                       (0.62 + 0.86 * structure);
        float radiance = pow(relativeTemperature, 2.1) * pow(softShift, 3.0) * (0.16 + 3.6 * structure * structure);
        glow = blackBodyRadiance(kelvin, radiance);
    } else {
        float kelvin = uDiskInnerTemperature * relativeTemperature * supplyHeat * shift;
        glow = blackBodyRadiance(kelvin, pow(relativeTemperature, 4.0) * pow(shift, 4.0));
    }
    glow *= uDiskBrightness * (1.0 + uFlare * exp(-pow((radius - diskInner * 1.5) / (diskInner * 1.3), 2.0)));

    float caught = 1.0 - exp(-opticalStep);
    accumulated += glow * caught * transmittance;
    transmittance *= 1.0 - caught;
}

void gatherStar(vec3 from, vec3 to, float energy, inout vec3 accumulated, inout float transmittance) {
    vec3 travel = to - from;
    float lengthSquared = max(dot(travel, travel), 1.0e-8);
    float nearestShell = clamp(dot(uStarShell.xyz - from, travel) / lengthSquared, 0.0, 1.0);
    if (length(from + travel * nearestShell - uStarShell.xyz) > uStarShell.w) return;
    float span = sqrt(lengthSquared);
    for (int index = 0; index < uStarCount; ++index) {
        vec4 parcel = uStarParcel[index];
        float thinning = 1.0;
        if (index + 1 < uStarCount) {
            vec4 following = uStarParcel[index + 1];
            vec3 link = following.xyz - parcel.xyz;
            float gap = length(link);
            if (gap < 13.0) {
                float place = clamp(dot((from + to) * 0.5 - parcel.xyz, link) / max(gap * gap, 1.0e-6), 0.0, 1.0);
                parcel = mix(parcel, following, place);
                thinning = 1.0 / (1.0 + gap * 0.55);
            }
        }
        float along = clamp(dot(parcel.xyz - from, travel) / lengthSquared, 0.0, 1.0);
        vec3 offset = from + travel * along - parcel.xyz;
        float ratio = dot(offset, offset) / (parcel.w * parcel.w);
        if (ratio > 4.0) continue;
        vec3 lineOffset = from + travel * (dot(parcel.xyz - from, travel) / lengthSquared) - parcel.xyz;
        float rimRatio = dot(lineOffset, lineOffset) / (parcel.w * parcel.w);
        float streaks = 0.55 + 0.9 * textureLod(uTurbulence, parcel.xz * 0.031 + offset.xy * 0.09, 0.0).g;
        float density = exp(-ratio * 1.9) * 2.6 * uStarLight[index].y * thinning * mix(streaks, 1.0, thinning * thinning);
        float caught = 1.0 - exp(-density * min(span, parcel.w * 1.8) / parcel.w);
        float redshift = sqrt(max(1.0 - 2.0 / max(length(parcel.xyz), 2.05), 0.0));
        vec3 glow = blackBodyRadiance(uStarLight[index].x * mix(1.0, redshift, 0.6) * (0.44 + 0.38 * exp(-rimRatio * 1.3)),
                                      (1.6 + (9.0 + 15.0 * thinning) * exp(-rimRatio * 1.9)) * redshift * mix(streaks, 1.0, thinning * thinning));
        accumulated += glow * caught * transmittance;
        transmittance *= 1.0 - caught;
    }
}

vec3 jetEmissionAt(vec3 position, float spin, float time) {
    float axialDistance = abs(position.y);
    if (axialDistance < 1.6 || axialDistance > 900.0) return vec3(0.0);
    float cylindrical = length(position.xz);
    float openingRadius = 0.55 + pow(axialDistance, 0.62) * 0.30;
    float profile = exp(-(cylindrical * cylindrical) / max(openingRadius * openingRadius, 1.0e-3));
    if (profile < 0.002) return vec3(0.0);

    float shockPhase = log(axialDistance + 1.0) * 5.5 - time * 0.65;
    float shockKnots = 0.55 + 0.45 * sin(shockPhase) * sin(shockPhase * 0.37 + 1.7);
    float filament = skyFractal(vec3(position.xz * 1.4, axialDistance * 0.35 - time * 0.4), 3);
    float attenuation = 1.0 / (1.0 + axialDistance * 0.055);

    vec3 innerColor = vec3(0.42, 0.72, 1.0);
    vec3 outerColor = vec3(0.85, 0.42, 1.0);
    vec3 tint = mix(innerColor, outerColor, clamp(axialDistance / 260.0, 0.0, 1.0));
    return tint * profile * shockKnots * (0.45 + filament) * attenuation * uJetStrength * 0.055;
}

void main() {
    vec2 normalizedScreen = (vScreenUv + uPixelJitter) * 2.0 - 1.0;
    vec3 viewDirection = normalize(uCameraForward +
                                   uCameraRight * (normalizedScreen.x * uTanHalfFieldOfView * uAspectRatio) +
                                   uCameraUp * (normalizedScreen.y * uTanHalfFieldOfView));

    float spin = clamp(uSpin, 0.0, 0.998);
    float spinSquared = spin * spin;
    vec3 cameraPosition = uCameraPosition;

    float planarSquared = cameraPosition.x * cameraPosition.x + cameraPosition.z * cameraPosition.z;
    float verticalSquared = cameraPosition.y * cameraPosition.y;
    float combined = planarSquared + verticalSquared - spinSquared;
    float radius = sqrt(max(0.5 * (combined + sqrt(max(combined * combined + 4.0 * spinSquared * verticalSquared, 0.0))), 1.0e-4));
    float theta = acos(clamp(cameraPosition.y / max(radius, 1.0e-4), -1.0, 1.0));
    float phi = atan(cameraPosition.z, cameraPosition.x);

    float sinTheta = max(sin(theta), 1.0e-4);
    float cosTheta = cos(theta);
    float sinPhi = sin(phi);
    float cosPhi = cos(phi);
    float oblate = sqrt(radius * radius + spinSquared);

    vec3 radialBasis = normalize(vec3((radius / oblate) * sinTheta * cosPhi, cosTheta, (radius / oblate) * sinTheta * sinPhi));
    vec3 polarBasis = normalize(vec3(oblate * cosTheta * cosPhi, -radius * sinTheta, oblate * cosTheta * sinPhi));
    vec3 azimuthBasis = vec3(-sinPhi, 0.0, cosPhi);

    vec3 incomingDirection = -viewDirection;
    vec3 localDirection = normalize(vec3(dot(incomingDirection, radialBasis),
                                         dot(incomingDirection, polarBasis),
                                         dot(incomingDirection, azimuthBasis)));

    float sigma = radius * radius + spinSquared * cosTheta * cosTheta;
    float delta = radius * radius - 2.0 * radius + spinSquared;
    if (delta <= 0.0) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }
    float metricA = (radius * radius + spinSquared) * (radius * radius + spinSquared) - spinSquared * delta * sinTheta * sinTheta;
    float frameDragging = 2.0 * spin * radius / max(metricA, 1.0e-6);
    float lapse = sqrt(max(sigma * delta / max(metricA, 1.0e-6), 1.0e-9));

    float momentumRadial = localDirection.x * sqrt(sigma / delta);
    float momentumPolar = localDirection.y * sqrt(sigma);
    float angularMomentum = localDirection.z * sinTheta * sqrt(metricA / max(sigma, 1.0e-6));
    float energy = lapse + frameDragging * angularMomentum;

    float horizon = horizonRadiusOf(spin) * 1.0009;
    float diskInner = max(uDiskInnerRadius, horizon + 0.05);

    vec3 accumulated = vec3(0.0);
    vec3 previousCartesian = boyerLindquistToCartesian(radius, theta, phi, spin);
    float transmittance = 1.0;
    float escapeRadius = max(420.0, radius * 1.25);
    float ditherOffset = fract(interleavedNoise(gl_FragCoord.xy) + uSampleOffset);
    float gasReach = uDiskOuterRadius * 1.18;
    float gasAngle = uDiskThickness * 3.2;
    float previousRadius = radius;
    float previousPhi = phi;
    bool escaped = false;
    bool captured = false;
    vec3 escapeDirection = viewDirection;

    for (int iteration = 0; iteration < uMaximumSteps; ++iteration) {
        float derivativeRadius, derivativeTheta, derivativePhi, derivativeMomentumRadial, derivativeMomentumPolar;
        geodesicDerivatives(radius, theta, momentumRadial, momentumPolar, energy, angularMomentum, spin,
                            derivativeRadius, derivativeTheta, derivativePhi,
                            derivativeMomentumRadial, derivativeMomentumPolar);

        float radialSpeed = abs(derivativeRadius) + 1.0e-6;
        float roomy = radius > gasReach * 1.3 ? 2.6 : 1.0;
        float targetAdvance = uStepFraction * (radius + 1.0) * roomy;
        float stepSize = targetAdvance / radialSpeed;
        float polarSpeed = abs(derivativeTheta) + 1.0e-6;
        float fromPlane = abs(theta - 1.57079633);
        float polarAdvance = 0.045;
        if (radius < gasReach && radius > diskInner * 0.72) {
            polarAdvance = clamp(max(uDiskThickness * 0.85, (fromPlane - gasAngle) * 0.8), 0.004, 0.045);
        }
        polarAdvance = min(polarAdvance, max(abs(sin(theta)) * 0.45, uStepFraction * 0.30));
        stepSize = min(stepSize, polarAdvance / polarSpeed);
        float azimuthSpeed = abs(derivativePhi) + 1.0e-6;
        stepSize = min(stepSize, 0.075 / azimuthSpeed);
        stepSize = -stepSize;

        float r1 = radius;
        float t1 = theta;
        float pr1 = momentumRadial;
        float pt1 = momentumPolar;
        float dr1 = derivativeRadius;
        float dt1 = derivativeTheta;
        float dp1 = derivativePhi;
        float dpr1 = derivativeMomentumRadial;
        float dpt1 = derivativeMomentumPolar;

        float dr2, dt2, dp2, dpr2, dpt2;
        geodesicDerivatives(r1 + 0.5 * stepSize * dr1, t1 + 0.5 * stepSize * dt1,
                            pr1 + 0.5 * stepSize * dpr1, pt1 + 0.5 * stepSize * dpt1,
                            energy, angularMomentum, spin, dr2, dt2, dp2, dpr2, dpt2);

        if (uIntegratorOrder <= 1) {
            radius = r1 + stepSize * dr2;
            theta = t1 + stepSize * dt2;
            phi = phi + stepSize * dp2;
            momentumRadial = pr1 + stepSize * dpr2;
            momentumPolar = pt1 + stepSize * dpt2;
        } else {
            float dr3, dt3, dp3, dpr3, dpt3;
            geodesicDerivatives(r1 + 0.5 * stepSize * dr2, t1 + 0.5 * stepSize * dt2,
                                pr1 + 0.5 * stepSize * dpr2, pt1 + 0.5 * stepSize * dpt2,
                                energy, angularMomentum, spin, dr3, dt3, dp3, dpr3, dpt3);

            float dr4, dt4, dp4, dpr4, dpt4;
            geodesicDerivatives(r1 + stepSize * dr3, t1 + stepSize * dt3,
                                pr1 + stepSize * dpr3, pt1 + stepSize * dpt3,
                                energy, angularMomentum, spin, dr4, dt4, dp4, dpr4, dpt4);

            float sixth = stepSize / 6.0;
            radius = r1 + sixth * (dr1 + 2.0 * dr2 + 2.0 * dr3 + dr4);
            theta = t1 + sixth * (dt1 + 2.0 * dt2 + 2.0 * dt3 + dt4);
            phi = phi + sixth * (dp1 + 2.0 * dp2 + 2.0 * dp3 + dp4);
            momentumRadial = pr1 + sixth * (dpr1 + 2.0 * dpr2 + 2.0 * dpr3 + dpr4);
            momentumPolar = pt1 + sixth * (dpt1 + 2.0 * dpt2 + 2.0 * dpt3 + dpt4);
        }

        if (radius <= horizon) {
            captured = true;
            break;
        }

        vec3 currentCartesian = boyerLindquistToCartesian(radius, theta, phi, spin);
        if (uJetStrength > 0.001) {
            float segmentLength = length(currentCartesian - previousCartesian);
            accumulated += transmittance * jetEmissionAt((currentCartesian + previousCartesian) * 0.5, spin, uTime) *
                           min(segmentLength, 6.0);
        }

        if (min(radius, previousRadius) < gasReach &&
            min(abs(currentCartesian.y), abs(previousCartesian.y)) < gasAngle * max(radius, previousRadius) * 1.1 + 0.02) {
            vec3 segment = currentCartesian - previousCartesian;
            float portion = length(segment) / float(uGasSamples);
            for (int part = 0; part < uGasSamples; ++part) {
                float blend = (float(part) + ditherOffset) / float(uGasSamples);
                gatherGas(previousCartesian + segment * blend, mix(previousRadius, radius, blend),
                          mix(previousPhi, phi, blend), portion, energy, angularMomentum, spin, diskInner,
                          accumulated, transmittance);
            }
        }
        if (uStarCount > 0) gatherStar(previousCartesian, currentCartesian, energy, accumulated, transmittance);
        if (transmittance < 0.004) break;

        if (radius > escapeRadius && radius > previousRadius) {
            escaped = true;
            escapeDirection = normalize(currentCartesian - previousCartesian);
            break;
        }

        previousCartesian = currentCartesian;
        previousRadius = radius;
        previousPhi = phi;
    }

    if (!captured && transmittance > 0.004) {
        if (!escaped) {
            escapeDirection = normalize(previousCartesian);
        }
        float backgroundShift = clamp(1.0 / max(energy, 1.0e-3), 0.2, 5.0);
        vec3 sky = sampleDeepSky(escapeDirection, uTime, uSkyDetail);
        accumulated += applySpectralShift(sky, backgroundShift) * transmittance * uSkyBrightness;
    }

    fragColor = vec4(min(accumulated * uExposure, vec3(900.0)), 1.0);
}
)GLSL";

f32 latticeHash(i32 x, i32 y, u32 seed) {
    u32 value = static_cast<u32>(x) * 374761393u + static_cast<u32>(y) * 668265263u + seed * 2246822519u;
    value = (value ^ (value >> 13)) * 1274126177u;
    value ^= value >> 16;
    return static_cast<f32>(value & 0xFFFFFFu) / static_cast<f32>(0xFFFFFF);
}

f32 periodicNoise(f32 x, f32 y, i32 periodX, i32 periodY, u32 seed) {
    const f32 floorX = std::floor(x);
    const f32 floorY = std::floor(y);
    const f32 localX = x - floorX;
    const f32 localY = y - floorY;
    const f32 weightX = localX * localX * localX * (localX * (localX * 6.0f - 15.0f) + 10.0f);
    const f32 weightY = localY * localY * localY * (localY * (localY * 6.0f - 15.0f) + 10.0f);
    const auto wrap = [](i32 value, i32 period) { return ((value % period) + period) % period; };
    const i32 x0 = wrap(static_cast<i32>(floorX), periodX);
    const i32 x1 = wrap(static_cast<i32>(floorX) + 1, periodX);
    const i32 y0 = wrap(static_cast<i32>(floorY), periodY);
    const i32 y1 = wrap(static_cast<i32>(floorY) + 1, periodY);
    const f32 upper = mixValue(latticeHash(x0, y0, seed), latticeHash(x1, y0, seed), weightX);
    const f32 lower = mixValue(latticeHash(x0, y1, seed), latticeHash(x1, y1, seed), weightX);
    return mixValue(upper, lower, weightY);
}

f32 periodicFractal(f32 u, f32 v, i32 baseU, i32 baseV, i32 octaves, u32 seed, bool ridged) {
    f32 total = 0.0f;
    f32 amplitude = 0.5f;
    f32 normalization = 0.0f;
    for (i32 octave = 0; octave < octaves; ++octave) {
        const i32 periodU = baseU << octave;
        const i32 periodV = baseV << octave;
        f32 value = periodicNoise(u * static_cast<f32>(periodU), v * static_cast<f32>(periodV), periodU, periodV,
                                  seed + static_cast<u32>(octave) * 17u);
        if (ridged) {
            value = 1.0f - std::fabs(value * 2.0f - 1.0f);
            value *= value;
        }
        total += value * amplitude;
        normalization += amplitude;
        amplitude *= 0.55f;
    }
    return total / normalization;
}

GLuint createTurbulenceTexture() {
    constexpr i32 size = 768;
    std::vector<f32> pixels(static_cast<usize>(size) * size * 2);
    for (i32 row = 0; row < size; ++row) {
        const f32 v = (static_cast<f32>(row) + 0.5f) / static_cast<f32>(size);
        for (i32 column = 0; column < size; ++column) {
            const f32 u = (static_cast<f32>(column) + 0.5f) / static_cast<f32>(size);
            const f32 bend = periodicFractal(u, v, 3, 5, 3, 91u, false) - 0.5f;
            const f32 swirl = periodicFractal(u, v, 4, 7, 2, 47u, false) - 0.5f;
            const f32 warpedU = u + bend * 0.10f;
            const f32 warpedV = v + swirl * 0.055f;
            const usize offset = (static_cast<usize>(row) * size + column) * 2;
            pixels[offset] = periodicFractal(warpedU, warpedV, 3, 11, 6, 5u, false);
            pixels[offset + 1] = periodicFractal(warpedU, warpedV, 4, 22, 5, 23u, true);
        }
    }
    GLuint texture = 0;
    glGenTextures(1, &texture);
    glBindTexture(GL_TEXTURE_2D, texture);
    glPixelStorei(GL_UNPACK_ALIGNMENT, 4);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_RG16F, size, size, 0, GL_RG, GL_FLOAT, pixels.data());
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_REPEAT);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_REPEAT);
    return texture;
}

std::string buildFragmentSource() {
    std::string source = "#version 330 core\n";
    source += kColorCommonSource;
    source += kSkyCommonSource;
    source += kBlackHoleFragmentBody;
    return source;
}

}

Status BlackHolePass::initialize() {
    triangle.initialize();
    const std::string fragmentSource = buildFragmentSource();
    const Status compiled = shader.compile("VoidHeartKerr", kFullscreenVertexSource, fragmentSource.c_str());
    if (!compiled.ok()) return compiled;
    turbulenceTexture = createTurbulenceTexture();
    logInfo("voidheart", "Kerr-Raymarcher bereit");
    return statusOk();
}

void BlackHolePass::release() {
    if (turbulenceTexture != 0) glDeleteTextures(1, &turbulenceTexture);
    if (profileTexture != 0) glDeleteTextures(1, &profileTexture);
    turbulenceTexture = 0;
    profileTexture = 0;
    shader.release();
    target.release();
    triangle.release();
}

namespace {

f32 haltonSequence(u32 index, u32 base) {
    f32 result = 0.0f;
    f32 fraction = 1.0f / static_cast<f32>(base);
    u32 cursor = index;
    while (cursor > 0) {
        result += static_cast<f32>(cursor % base) * fraction;
        cursor /= base;
        fraction /= static_cast<f32>(base);
    }
    return result;
}

}

void BlackHolePass::refreshTemperatureProfile(f32 innerRadius, f32 outerRadius, f32 spin) {
    if (profileTexture != 0 && innerRadius == profileInner && outerRadius == profileOuter && spin == profileSpin) return;
    profileInner = innerRadius;
    profileOuter = outerRadius;
    profileSpin = spin;
    constexpr i32 samples = 256;
    std::vector<f32> values(samples);
    for (i32 index = 0; index < samples; ++index) {
        const f64 share = (static_cast<f64>(index) + 0.5) / static_cast<f64>(samples);
        const f64 radius = innerRadius + share * share * maxValue(outerRadius * 1.2 - innerRadius, 0.1);
        values[index] = static_cast<f32>(BlackHoleModel::diskTemperatureAt(radius, innerRadius, 1.0, spin));
    }
    if (profileTexture == 0) glGenTextures(1, &profileTexture);
    glBindTexture(GL_TEXTURE_2D, profileTexture);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_R32F, samples, 1, 0, GL_RED, GL_FLOAT, values.data());
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
}

void BlackHolePass::render(const Camera& camera, const BlackHoleRenderParameters& parameters, u32 targetWidth,
                           u32 targetHeight) {
    if (!shader.valid()) return;

    const bool sharpening = parameters.accumulate && !parameters.flowing;
    convergenceLimit = parameters.accumulate ? maxValue(parameters.accumulationLimit, 1u) : 1u;
    const f32 scale = sharpening ? clampValue(parameters.accumulationResolutionScale, 0.25f, 1.0f)
                                            : clampValue(parameters.resolutionScale, 0.25f, 1.0f);
    const u32 width = maxValue<u32>(64, static_cast<u32>(static_cast<f32>(targetWidth) * scale));
    const u32 height = maxValue<u32>(64, static_cast<u32>(static_cast<f32>(targetHeight) * scale));
    if (!target.valid() || target.width() != width || target.height() != height) {
        target.create(width, height, GL_RGBA16F, false);
        sampleIndex = 0;
    }
    if (!parameters.accumulate) sampleIndex = 0;
    if (sampleIndex >= convergenceLimit && !parameters.flowing) return;

    const DVec3 offset = camera.position() - parameters.centerWorldPosition;
    const f64 inverseRadius = 1.0 / parameters.gravitationalRadiusMeters;
    const Vec3 cameraInGravitationalRadii(static_cast<f32>(offset.x * inverseRadius),
                                          static_cast<f32>(offset.y * inverseRadius),
                                          static_cast<f32>(offset.z * inverseRadius));

    const f32 innerRadius = parameters.diskInnerRadius > 0.0f
                                ? parameters.diskInnerRadius
                                : innermostStableCircularOrbit(parameters.spinParameter);

    target.bindForDrawing();
    glDisable(GL_DEPTH_TEST);
    glDisable(GL_CULL_FACE);

    if (sampleIndex == 0) {
        target.clear(0.0f, 0.0f, 0.0f, 1.0f, false);
        glDisable(GL_BLEND);
    } else if (gl().blendColor) {
        const f32 even = 1.0f / static_cast<f32>(sampleIndex + 1);
        const f32 weight = parameters.flowing ? maxValue(even, parameters.flowingWeight) : even;
        glEnable(GL_BLEND);
        gl().blendColor(0.0f, 0.0f, 0.0f, weight);
        glBlendFunc(GL_CONSTANT_ALPHA, GL_ONE_MINUS_CONSTANT_ALPHA);
    } else {
        target.clear(0.0f, 0.0f, 0.0f, 1.0f, false);
        glDisable(GL_BLEND);
    }

    const f32 jitterX = sampleIndex == 0 ? 0.0f
                                         : (haltonSequence(sampleIndex, 2) - 0.5f) / static_cast<f32>(width);
    const f32 jitterY = sampleIndex == 0 ? 0.0f
                                         : (haltonSequence(sampleIndex, 3) - 0.5f) / static_cast<f32>(height);

    refreshTemperatureProfile(innerRadius, parameters.diskOuterRadius, parameters.spinParameter);
    bindTextureUnit(0, turbulenceTexture);
    bindTextureUnit(1, profileTexture);

    shader.bind();
    shader.setTextureUnit("uTurbulence", 0);
    shader.setTextureUnit("uTemperatureProfile", 1);
    shader.setFloat("uSampleOffset", std::fmod(static_cast<f32>(frameIndex % 1024u) * 0.61803399f, 1.0f));
    shader.setFloat("uCinematic", parameters.cinematicColors ? 1.0f : 0.0f);
    shader.setFloat("uFlare", parameters.flare);
    shader.setFloat("uSkyBrightness", parameters.skyBrightness);
    shader.setInt("uGasSamples", parameters.gasSamples);
    shader.setInt("uStarCount", static_cast<i32>(parameters.starCount));
    if (parameters.starCount > 0) {
        shader.setVec4("uStarShell", parameters.starShell);
        for (u32 index = 0; index < parameters.starCount; ++index) {
            const std::string slot = "[" + std::to_string(index) + "]";
            shader.setVec4(("uStarParcel" + slot).c_str(), parameters.starParcels[index]);
            shader.setVec2(("uStarLight" + slot).c_str(), parameters.starTemperatures[index],
                           parameters.starBrightness[index]);
        }
    }
    shader.setVec2("uPixelJitter", jitterX, jitterY);
    shader.setVec3("uCameraRight", camera.right());
    shader.setVec3("uCameraUp", camera.up());
    shader.setVec3("uCameraForward", camera.forward());
    shader.setVec3("uCameraPosition", cameraInGravitationalRadii);
    shader.setFloat("uTanHalfFieldOfView", std::tan(camera.verticalFieldOfView() * 0.5f));
    shader.setFloat("uAspectRatio", camera.aspectRatio());
    shader.setFloat("uSpin", parameters.spinParameter);
    shader.setFloat("uDiskInnerRadius", innerRadius);
    shader.setFloat("uDiskOuterRadius", parameters.diskOuterRadius);
    shader.setFloat("uDiskInnerTemperature", parameters.diskInnerTemperatureKelvin);
    shader.setFloat("uDiskThickness", parameters.diskThickness * 0.42f);
    shader.setFloat("uDiskOpacity", parameters.diskOpacity);
    shader.setFloat("uDiskBrightness", parameters.diskBrightness);
    shader.setFloat("uJetStrength", parameters.jetStrength);
    shader.setFloat("uAccretionRate", parameters.accretionRate);
    shader.setFloat("uTime", parameters.elapsedSeconds);
    shader.setFloat("uExposure", parameters.exposureScale);
    shader.setFloat("uStepFraction", parameters.stepFraction);
    shader.setInt("uMaximumSteps", static_cast<i32>(parameters.maximumSteps));
    shader.setInt("uIntegratorOrder", parameters.integratorOrder);
    shader.setInt("uSkyDetail", parameters.skyDetail);

    triangle.draw();
    glDisable(GL_BLEND);
    bindTextureUnit(1, 0);
    bindTextureUnit(0, 0);
    ++sampleIndex;
    ++frameIndex;
}

f32 BlackHolePass::horizonRadius(f32 spin) {
    const f32 clamped = clampValue(spin, 0.0f, 0.998f);
    return 1.0f + std::sqrt(maxValue(1.0f - clamped * clamped, 0.0f));
}

f32 BlackHolePass::innermostStableCircularOrbit(f32 spin) {
    const f32 clamped = clampValue(spin, 0.0f, 0.998f);
    const f32 factorOne = 1.0f + std::cbrt(1.0f - clamped * clamped) *
                                     (std::cbrt(1.0f + clamped) + std::cbrt(1.0f - clamped));
    const f32 factorTwo = std::sqrt(3.0f * clamped * clamped + factorOne * factorOne);
    return 3.0f + factorTwo - std::sqrt(maxValue((3.0f - factorOne) * (3.0f + factorOne + 2.0f * factorTwo), 0.0f));
}

f32 BlackHolePass::photonSphereRadius(f32 spin) {
    const f32 clamped = clampValue(spin, 0.0f, 0.998f);
    return 2.0f * (1.0f + std::cos((2.0f / 3.0f) * std::acos(-clamped)));
}

f32 BlackHolePass::ergosphereRadius(f32 spin, f32 polarCosine) {
    const f32 clamped = clampValue(spin, 0.0f, 0.998f);
    const f32 inner = 1.0f - clamped * clamped * polarCosine * polarCosine;
    return 1.0f + std::sqrt(maxValue(inner, 0.0f));
}

f64 BlackHolePass::timeDilationFactor(f64 radiusInGravitationalRadii, f64 spin) {
    const f64 horizon = 1.0 + std::sqrt(maxValue(1.0 - spin * spin, 0.0));
    if (radiusInGravitationalRadii <= horizon) return 0.0;
    const f64 ratio = 2.0 / radiusInGravitationalRadii;
    return std::sqrt(maxValue(1.0 - ratio, 0.0));
}

}
