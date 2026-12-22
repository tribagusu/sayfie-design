// Hair.swift - hair v2: compact, rounded, swept UP and BACK hair with a broad raised front quiff (head-local space).
// Built as ONE signed-distance field so the mesh stays a single integrated, editable surface:
//   1. a squared dome (superellipsoid) that is tight at the sides and low at the back,
//   2. a raised front crest (quiff) that lifts forward/up from the hairline and rolls back over the crown,
//   3. a few large flowing lobes whose shallow valleys are cut along curves that converge on a crown whorl,
//   4. a clean, broad hairline (shallowly concave front, angled temples, tapering behind the ear to the nape).
// Hair v1 (the previous chunky-tuft hair) stays in Head.swift as `Head.hairV1` for the old-vs-new comparison.
import SceneKit
import simd

enum HairV2 {
    // dome: centre and half sizes. Skull is an ellipsoid at (0, 0.05, -0.02) with radii (0.254, 0.262, 0.268).
    static let c = V3(0, 0.094, -0.040)
    static let a = V3(0.272, 0.314, 0.290)
    static let n: Float = 4.0                      // super-ellipsoid exponent: 2 = ellipsoid, higher = squarer
    static let whorl = V2(-0.012, -0.150)          // crown point the ridges converge on (x, z)

    /// squared dome field, roughly a signed distance (scaled by the smallest radius)
    static func dome(_ p: V3) -> Float {
        // the dome is sheared so the front rises and the back falls (up-and-back sweep seen from the side)
        let q = V3(abs(p.x - c.x) / a.x, abs(p.y - c.y - 0.20 * (p.z - c.z) * sstep(0.0, 0.2, p.y)) / a.y, abs(p.z - c.z) / a.z)
        let s = pow(pow(q.x, n) + pow(q.y, n) + pow(q.z, n), 1 / n)
        let sq = (s - 1) * 0.27
        // lower down the hair hugs the skull (thin at nape and sides); the squared volume only builds up on top
        let t = tab([-0.06, 0.05, 0.16, 0.26], [0.018, 0.022, 0.042, 0.085], p.y)
        let hug = sdEllipsoid(p, V3(0, 0.05, -0.02), V3(0.254 + t, 0.262 + t, 0.268 + t))
        return smax(sq, hug, 0.02)
    }

    /// hairline height as a function of (x, z): broad and shallow at the front, angled temples, above the ear, then
    /// sloping down behind the ear to a rounded nape line.
    static func hairLine(_ x: Float, _ z: Float) -> Float {
        let ax = abs(x)
        // angle measured around the skull axis: 0 = straight ahead, pi = straight back
        let phi = atan2(ax, z + 0.020)
        let ks: [Float] = [0.00, 0.30, 0.58, 0.82, 1.10, 1.38, 1.70, 2.05, 2.45, 2.85, 3.1416]
        let vs: [Float] = [0.158, 0.166, 0.150, 0.116, 0.084, 0.068, 0.052, 0.000, -0.070, -0.125, -0.145]
        var y = tab(ks, vs, phi)
        // very slight asymmetry: the swept side of the fringe sits a touch lower
        y += -0.004 * sstep(-0.12, 0.12, x)
        return y
    }

    /// shallow curved valleys between big lobes: each is a curve from the front hairline to the crown whorl
    struct Valley { var x0: Float; var z0: Float; var bend: Float; var w: Float; var depth: Float }
    static let valleys: [Valley] = [
        Valley(x0: -0.175, z0: 0.215, bend: -0.050, w: 0.020, depth: 0.0070),
        Valley(x0: -0.060, z0: 0.235, bend: -0.034, w: 0.022, depth: 0.0062),
        Valley(x0:  0.070, z0: 0.235, bend:  0.032, w: 0.022, depth: 0.0065),
        Valley(x0:  0.180, z0: 0.200, bend:  0.058, w: 0.022, depth: 0.0070),
    ]

    @inline(__always) static func segDist(_ p: V2, _ a0: V2, _ b0: V2) -> Float {
        let pa = p - a0, ba = b0 - a0
        let h = clampf(simd_dot(pa, ba) / simd_dot(ba, ba), 0, 1)
        return simd_length(pa - ba * h)
    }

    /// 2D distance from the (x,z) footprint of the point to a bent line (front point -> mid -> whorl)
    static func valleyDist(_ v: Valley, _ x: Float, _ z: Float) -> Float {
        let a0 = V2(v.x0, v.z0)
        let b0 = V2(mixf(v.x0, whorl.x, 0.55) + v.bend, mixf(v.z0, whorl.y, 0.50))
        let c0 = V2(mixf(v.x0, whorl.x, 0.88) + v.bend * 0.35, mixf(v.z0, whorl.y, 0.86))
        let p = V2(x, z)
        return min(segDist(p, a0, b0), min(segDist(p, b0, c0), segDist(p, c0, whorl)))
    }

    static func field(_ p: V3) -> Float {
        // ---- 1. squared dome, with the sweep: the whole top leans a little toward character's right (viewer -x)
        var q = p
        q.x += 0.020 * sstep(0.10, 0.34, p.y)
        var d = dome(q)

        // ---- 2. front crest (quiff): a broad raised mass starting at the hairline, rising up and rolling back
        // (the hairline is clipped later, so the mass can start inside the forehead)
        let crest = sdRoundCone(V3(abs(p.x + 0.014) , p.y, p.z), V3(0.0, 0.215, 0.222), V3(0.0, 0.312, 0.060), 0.104, 0.114)
        let crestRidge = sdRoundCone(V3(abs(p.x + 0.014), p.y, p.z), V3(0.060, 0.210, 0.170), V3(0.050, 0.300, 0.050), 0.060, 0.066)
        d = smin(d, smin(crest, crestRidge, 0.04), 0.05)

        // ---- 3. big lobes: valleys cut along curves converging on the crown, only on the upper surface
        let upper = sstep(0.10, 0.25, p.y)
        var g: Float = 0
        for v in valleys {
            let dd = valleyDist(v, p.x, p.z)
            // valley fades near the front lip (so the hairline edge stays clean) and near the whorl
            let t = clampf((v.z0 - p.z) / (v.z0 - whorl.y), 0, 1)
            let fade = sstep(0.0, 0.16, t) * (1 - 0.55 * sstep(0.80, 1.0, t))
            g += v.depth * exp(-(dd * dd) / (v.w * v.w)) * fade
        }
        d += g * upper
        // soft crown whorl dimple where the lobes meet
        let wd = simd_length(V2(p.x - whorl.x, p.z - whorl.y))
        d += 0.006 * exp(-(wd * wd) / (0.030 * 0.030)) * upper
        return d
    }

    /// final hair field: shape, clipped by the hairline with a soft rounded edge
    static func hair(_ p: V3) -> Float {
        let hl = hairLine(p.x, p.z) - p.y
        return smax(field(p), hl, 0.018)
    }
}
