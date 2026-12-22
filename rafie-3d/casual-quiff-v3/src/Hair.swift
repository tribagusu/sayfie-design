// Hair.swift - hair v3 (casual-quiff-v3): TALL, exaggerated quiff swept up and back (head-local space).
// One signed-distance field meshed to ONE editable mesh. Parts:
//   1. a thin skull-hugging cap (tight sides, low nape),
//   2. a fan of tapered "swoop clumps": each is a curved tube that rises from the front hairline, goes UP, then rolls
//      BACK over the crown and tapers to a point. Heights, leans and tips differ clump to clump, so the top outline
//      is a swooping wave and not a smooth dome,
//   3. a second, lower row of back-sweeping clumps that starts on the crown and fills the volume behind the wave,
//   4. a crisp hairline table (front, temples, behind the ear, nape).
// Inspired by the tall swooping silhouette of the founder's reference; not a copy of any character.
import SceneKit
import simd

enum HairV3 {
    /// one swoop clump: control points (x, y, z) and radii, smoothed with Catmull-Rom into a chain of round cones
    struct Clump {
        var pts: [V3]
        var radii: [Float]
        var samples: Int
        var chainP: [V3] = []
        var chainR: [Float] = []
        var lo = V3(0, 0, 0), hi = V3(0, 0, 0)
        init(_ pts: [V3], _ radii: [Float], samples: Int = 9) {
            self.pts = pts; self.radii = radii; self.samples = samples
            chainP = catmullRom(pts, samples: samples)
            // radii interpolated along the same parameter
            chainR = (0..<samples).map { s in
                let t = Float(s) / Float(samples - 1) * Float(radii.count - 1)
                let i = min(Int(t), radii.count - 2); let u = t - Float(i)
                return radii[i] + (radii[i + 1] - radii[i]) * u
            }
            let r = (radii.max() ?? 0.1) + 0.06
            lo = V3(chainP.map { $0.x }.min()! - r, chainP.map { $0.y }.min()! - r, chainP.map { $0.z }.min()! - r)
            hi = V3(chainP.map { $0.x }.max()! + r, chainP.map { $0.y }.max()! + r, chainP.map { $0.z }.max()! + r)
        }
        @inline(__always) func dist(_ p: V3) -> Float {
            // cheap reject outside the bounding box
            if p.x < lo.x || p.y < lo.y || p.z < lo.z || p.x > hi.x || p.y > hi.y || p.z > hi.z {
                let q = V3(max(lo.x - p.x, 0, p.x - hi.x), max(lo.y - p.y, 0, p.y - hi.y), max(lo.z - p.z, 0, p.z - hi.z))
                return simd_length(q) + 0.05
            }
            return sdChain(p, chainP, chainR)
        }
    }

    /// Front wave: from the forehead hairline, UP, then back. h = height above the hairline, lean = sideways drift
    /// of the tip (negative x = toward the viewer's left = character's right), w = clump half width.
    static func swoop(x0: Float, h: Float, lean: Float, w: Float, tipBack: Float = 0.0) -> Clump {
        let y0: Float = 0.17
        return Clump([
            V3(x0,               y0,            0.200),
            V3(x0 + lean * 0.10, y0 + 0.35 * h, 0.255),
            V3(x0 + lean * 0.35, y0 + 0.70 * h, 0.222),
            V3(x0 + lean * 0.65, y0 + 0.95 * h, 0.120),
            V3(x0 + lean * 0.90, y0 + 1.00 * h, 0.000 + tipBack * 0.3),
            V3(x0 + lean * 1.10, y0 + 0.88 * h, -0.090 + tipBack),
            V3(x0 + lean * 1.25, y0 + 0.70 * h, -0.160 + tipBack),
        ], [w * 0.95, w * 1.00, w * 0.96, w * 0.88, w * 0.70, w * 0.38, w * 0.08], samples: 12)
    }

    /// Back row: starts on the crown, rises a little and sweeps back/down over the back of the head
    static func backSweep(x0: Float, h: Float, w: Float, z0: Float) -> Clump {
        Clump([
            V3(x0 * 0.7, 0.20,         z0),
            V3(x0 * 0.9, 0.20 + 0.50 * h, z0 - 0.05),
            V3(x0 * 1.1, 0.20 + 0.70 * h, z0 - 0.13),
            V3(x0 * 1.3, 0.20 + 0.50 * h, z0 - 0.22),
            V3(x0 * 1.4, 0.20 + 0.15 * h, z0 - 0.29),
        ], [w, w * 0.95, w * 0.80, w * 0.50, w * 0.14], samples: 9)
    }

    // 9 overlapping clumps, centre-left tallest, uneven heights and leans so the outline is a swooping wave, not a comb
    static let front: [Clump] = [
        swoop(x0: -0.215, h: 0.27, lean: -0.050, w: 0.060, tipBack: -0.02),
        swoop(x0: -0.165, h: 0.40, lean: -0.050, w: 0.066, tipBack: 0.02),
        swoop(x0: -0.115, h: 0.50, lean: -0.045, w: 0.072, tipBack: 0.05),
        swoop(x0: -0.060, h: 0.57, lean: -0.040, w: 0.076, tipBack: 0.03),
        swoop(x0: -0.005, h: 0.60, lean: -0.030, w: 0.078, tipBack: 0.07),
        swoop(x0:  0.050, h: 0.56, lean: -0.015, w: 0.076, tipBack: 0.04),
        swoop(x0:  0.105, h: 0.48, lean:  0.000, w: 0.072, tipBack: 0.06),
        swoop(x0:  0.158, h: 0.37, lean:  0.020, w: 0.066, tipBack: 0.02),
        swoop(x0:  0.210, h: 0.26, lean:  0.040, w: 0.058, tipBack: -0.02),
    ]
    static let back: [Clump] = [
        backSweep(x0: -0.13, h: 0.30, w: 0.070, z0: 0.03),
        backSweep(x0:  0.00, h: 0.38, w: 0.074, z0: 0.04),
        backSweep(x0:  0.13, h: 0.28, w: 0.068, z0: 0.03),
    ]

    /// solid core under the wave so the quiff reads as one thick swooping mass with tips, not an arch of horns
    static func core(_ p: V3) -> Float {
        let q = V3(p.x + 0.012, p.y, p.z)
        let a = sdRoundCone(V3(abs(q.x), q.y, q.z), V3(0, 0.20, 0.17), V3(0, 0.46, 0.10), 0.145, 0.100)
        let b = sdRoundCone(V3(abs(q.x), q.y, q.z), V3(0.05, 0.22, 0.14), V3(0.02, 0.47, -0.04), 0.12, 0.09)
        return smin(a, b, 0.04)
    }

    /// skull-hugging cap: thin, a little thicker toward the crown
    static func cap(_ p: V3) -> Float {
        let t = tab([-0.06, 0.05, 0.16, 0.26], [0.014, 0.018, 0.030, 0.050], p.y)
        return sdEllipsoid(p, V3(0, 0.05, -0.02), V3(0.254 + t, 0.262 + t, 0.268 + t))
    }

    /// hairline height as a function of (x, z): broad and flat at the front, angled temples, above the ear,
    /// then sloping down behind the ear to a rounded nape line.
    static func hairLine(_ x: Float, _ z: Float) -> Float {
        let ax = abs(x)
        let phi = atan2(ax, z + 0.020)
        let ks: [Float] = [0.00, 0.30, 0.58, 0.82, 1.10, 1.38, 1.70, 2.05, 2.45, 2.85, 3.1416]
        let vs: [Float] = [0.158, 0.166, 0.150, 0.116, 0.084, 0.068, 0.052, 0.000, -0.070, -0.125, -0.145]
        var y = tab(ks, vs, phi)
        y += -0.004 * sstep(-0.12, 0.12, x)
        return y
    }

    static func field(_ p: V3) -> Float {
        var d = cap(p)
        var g: Float = 1e9
        for c in front { g = smin(g, c.dist(p), 0.022) }
        var b: Float = 1e9
        for c in back { b = smin(b, c.dist(p), 0.022) }
        d = smin(d, smin(g, smin(b, core(p), 0.04), 0.03), 0.04)
        return d
    }

    /// final hair field: shape, clipped by the hairline with a soft rounded edge
    static func hair(_ p: V3) -> Float {
        let hl = hairLine(p.x, p.z) - p.y
        return smax(field(p), hl, 0.014)
    }
}
