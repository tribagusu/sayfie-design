// Head.swift - Rafie's sculpted head: skull, face, nose, ears and neck as one smooth solid,
// separate poseable eyes / eyelids / brows / mouth shapes, and the sculpted short quiff.
// All coordinates are head-local: origin at the head centre, +y up, +z facing forward.
import Foundation
import SceneKit
import simd

struct HeadModel {
    static let eyeRadius: Float = 0.095
    static let eyeX: Float = 0.175
    static let eyeY: Float = -0.03
    // Socket barely larger than the eyeball so lids emerge straight from the face (no dark ring).
    static let socketRadius: Float = 0.0995
    static let socketDepth: Float = 0.055
    let eyeZ: Float

    init() {
        // place eyeballs a fixed depth behind the face surface
        if let (p, _) = rayHit(HeadModel.base, origin: V3(HeadModel.eyeX, HeadModel.eyeY, 1.2), dir: V3(0, 0, -1)) {
            eyeZ = p.z - HeadModel.socketDepth
        } else {
            eyeZ = 0.35
        }
    }

    var eyeCenterL: V3 { V3(HeadModel.eyeX, HeadModel.eyeY, eyeZ) }
    var eyeCenterR: V3 { V3(-HeadModel.eyeX, HeadModel.eyeY, eyeZ) }

    /// Skull and face mass only (used to drape the hair).
    static func skull(_ p: V3) -> Float {
        let ap = V3(abs(p.x), p.y, p.z)
        var d = sdEllipsoid(p, V3(0, 0.06, -0.02), V3(0.46, 0.47, 0.47))
        d = smin(d, sdEllipsoid(p, V3(0, -0.13, 0.05), V3(0.41, 0.35, 0.40)), 0.14)
        d = smin(d, sdSphere(p, V3(0, -0.36, 0.22), 0.12), 0.10)
        d = smin(d, sdSphere(ap, V3(0.21, -0.14, 0.25), 0.15), 0.08)
        return d
    }

    /// Full head solid without eye sockets.
    static func base(_ p: V3) -> Float {
        let ap = V3(abs(p.x), p.y, p.z)
        var d = skull(p)
        // soft brow ridge
        d = smin(d, sdEllipsoid(ap, V3(0.17, 0.10, 0.36), V3(0.11, 0.04, 0.05)), 0.05)
        // nose: rounded tip, bridge, nostril wings
        var n = sdEllipsoid(p, V3(0, -0.125, 0.475), V3(0.062, 0.056, 0.058))
        n = smin(n, sdCapsule(p, V3(0, 0.02, 0.425), V3(0, -0.10, 0.475), 0.032), 0.04)
        n = smin(n, sdSphere(ap, V3(0.052, -0.148, 0.447), 0.035), 0.03)
        d = smin(d, n, 0.035)
        // ears, tilted back and flared slightly forward, with a carved bowl
        let R = rotY(-0.35) * rotX(-0.2)
        let q = R.transpose * (ap - V3(0.458, -0.07, -0.035))
        var ear = sdEllipsoid(q, .zero, V3(0.04, 0.118, 0.076))
        ear = smin(ear, sdEllipsoid(q, V3(0.0, -0.085, 0.01), V3(0.038, 0.045, 0.04)), 0.03) // lobe
        // helix rim then carved bowl
        ear = smin(ear, sdTorus(rotZ(Float.pi / 2).transpose * (q - V3(0.012, 0.004, 0.0)) * V3(1, 1, 1.45), 0.094, 0.013) / 1.45, 0.01)
        ear = ssub(ear, sdEllipsoid(q, V3(0.04, 0.005, 0.008), V3(0.028, 0.075, 0.045)), 0.014)
        d = smin(d, ear, 0.035)
        // neck (sturdy, young adult)
        d = smin(d, sdRoundCone(p, V3(0, -0.30, -0.09), V3(0, -1.0, -0.07), 0.15, 0.158), 0.1)
        return d
    }

    /// Head solid with eye sockets carved.
    func full(_ p: V3) -> Float {
        let ap = V3(abs(p.x), p.y, p.z)
        return ssub(HeadModel.base(p), sdSphere(ap, V3(HeadModel.eyeX, HeadModel.eyeY, eyeZ), HeadModel.socketRadius), 0.008)
    }

    // MARK: Hair

    static func hairline(_ p: V3) -> Float {
        let a = abs(atan2(p.x, p.z))  // 0 = front, pi = back
        var y: Float = 0.30
        y = mixf(y, 0.25, sstep(0.0, 0.75, a))
        y = mixf(y, 0.12, sstep(0.75, 1.35, a))
        y = mixf(y, 0.02, sstep(1.55, 2.05, a))
        y = mixf(y, -0.24, sstep(2.05, 2.6, a))
        return y
    }

    /// Smooth hair volume: short tapered sides, fuller top, swept-up quiff over the front.
    static func hairMass(_ p: V3) -> Float {
        let thick: Float = 0.018 + 0.07 * sstep(0.08, 0.50, p.y)
        var cap = skull(p) - thick
        cap = smax(cap, hairline(p) - p.y, 0.03)
        // quiff volume, lifted at the front and leaning toward his left
        let qR = rotZ(-0.14) * rotX(-0.38)
        let qq = qR.transpose * (p - V3(0.03, 0.49, 0.16))
        var quiff = sdEllipsoid(qq, .zero, V3(0.34, 0.16, 0.25))
        quiff = smax(quiff, hairline(p) + 0.03 - p.y, 0.04)
        cap = smin(cap, quiff, 0.09)
        // sideburns hugging the skin in front of the ears
        let ap = V3(abs(p.x), p.y, p.z)
        let burn = max(skull(p) - 0.012, sdCapsule(ap, V3(0.42, 0.16, 0.07), V3(0.435, 0.0, 0.085), 0.034))
        return smin(cap, burn, 0.02)
    }

    /// Groove guide curves (rough, snapped onto the hair mass at build time).
    static let grooveGuides: [[V3]] = [
        // parting on his right
        [V3(-0.19, 0.52, 0.34), V3(-0.21, 0.58, 0.12), V3(-0.19, 0.56, -0.08), V3(-0.14, 0.52, -0.22)],
        // top clumps, swept back from the quiff
        [V3(-0.07, 0.64, 0.38), V3(-0.10, 0.66, 0.16), V3(-0.08, 0.62, -0.06), V3(-0.04, 0.55, -0.26)],
        [V3(0.06, 0.66, 0.36), V3(0.03, 0.67, 0.14), V3(0.03, 0.62, -0.08), V3(0.03, 0.55, -0.27)],
        [V3(0.19, 0.62, 0.30), V3(0.16, 0.64, 0.10), V3(0.14, 0.60, -0.10), V3(0.11, 0.53, -0.27)],
        [V3(0.30, 0.54, 0.22), V3(0.29, 0.56, 0.04), V3(0.25, 0.54, -0.14)],
        // his left side, swept back over the ear
        [V3(0.39, 0.40, 0.17), V3(0.44, 0.36, 0.0), V3(0.44, 0.30, -0.18), V3(0.38, 0.24, -0.32)],
        // his right side, below the parting
        [V3(-0.33, 0.47, 0.20), V3(-0.40, 0.42, 0.02), V3(-0.41, 0.34, -0.17), V3(-0.35, 0.26, -0.33)],
        // back of the head
        [V3(-0.16, 0.50, -0.30), V3(-0.20, 0.32, -0.45), V3(-0.18, 0.10, -0.48)],
        [V3(0.16, 0.50, -0.30), V3(0.20, 0.32, -0.45), V3(0.18, 0.10, -0.48)],
    ]
    static let grooveRadius: [Float] = [0.017, 0.015, 0.015, 0.014, 0.012, 0.012, 0.012, 0.011, 0.011]

    /// Short tips flicking up out of the quiff front edge (defines the silhouette).
    static let flicks: [([V3], [Float])] = [
        ([V3(-0.15, 0.56, 0.30), V3(-0.12, 0.62, 0.40), V3(-0.07, 0.65, 0.43)], [0.05, 0.034, 0.012]),
        ([V3(-0.02, 0.60, 0.32), V3(0.02, 0.68, 0.40), V3(0.08, 0.71, 0.41)], [0.055, 0.036, 0.012]),
        ([V3(0.12, 0.60, 0.28), V3(0.17, 0.66, 0.34), V3(0.24, 0.67, 0.34)], [0.05, 0.032, 0.011]),
        ([V3(0.25, 0.54, 0.22), V3(0.31, 0.57, 0.25), V3(0.37, 0.55, 0.24)], [0.042, 0.028, 0.01]),
    ]

    /// Final sculpted hair: mass + flicks, with grooves carved between clumps.
    static func hair(_ p: V3, grooves: [[V3]]) -> Float {
        var d = hairMass(p)
        for f in flicks { d = smin(d, sdChain(p, f.0, f.1), 0.03) }
        var g: Float = 1e9
        for (i, path) in grooves.enumerated() {
            let r = grooveRadius[i]
            let n = path.count
            let radii = (0..<n).map { k -> Float in
                let t = Float(k) / Float(max(n - 1, 1))
                return r * (0.35 + 0.65 * pow(sin(Float.pi * t), 0.5))
            }
            g = min(g, sdChain(p, path, radii))
        }
        return ssub(d, g, 0.012)
    }

    /// Snap groove guides onto the hair mass surface and densify them.
    static func snappedGrooves() -> [[V3]] {
        let mass: SDF = { HeadModel.hairMass($0) }
        return grooveGuides.map { guide in
            catmullRom(guide, samples: max(8, guide.count * 6)).map { snapToSurface(mass, $0, offset: 0.002) }
        }
    }

    // MARK: Brows (brow-local: x along the brow, y up, z out of the skin)

    static func brow(_ p0: V3, mirrored: Bool) -> Float {
        var p = p0
        if mirrored { p.x = -p.x }
        let s: Float = 1.9
        let q = V3(p.x, p.y, p.z * s)
        // inner end sits level (friendly), gentle arch, tapered outer tail
        let d = sdChain(q, [V3(-0.078, 0.002, 0.0), V3(-0.022, 0.017, 0.0), V3(0.036, 0.014, -0.02), V3(0.083, -0.007, -0.05)],
                        [0.025, 0.024, 0.019, 0.011], 0.01)
        return d / s
    }

    // MARK: Eyelids (eye-local, before rotation the upper lid covers y > 0)

    static func upperLid(_ p: V3) -> Float {
        let r = len(p)
        let shell = abs(r - (eyeRadius + 0.0058)) - 0.0028
        return smax(shell, -p.y, 0.003)
    }
    static func upperLash(_ p: V3) -> Float {
        let r = len(p)
        let shell = abs(r - (eyeRadius + 0.0080)) - 0.0042
        var d = smax(shell, abs(p.y - 0.0045) - 0.0058, 0.002)
        d = smax(d, -p.z - 0.02, 0.01)
        return d
    }
    static func lowerLid(_ p: V3) -> Float {
        let r = len(p)
        let shell = abs(r - (eyeRadius + 0.0055)) - 0.0028
        return smax(shell, p.y, 0.003)
    }
}

// MARK: - Parametric eye parts

enum EyeParts {
    static func sclera() -> Mesh {
        let r = HeadModel.eyeRadius
        var m = Mesher.grid(nu: 64, nv: 40, closedU: true) { u, v in
            let th = v * Float.pi, ph = u * 2 * Float.pi
            let n = V3(sin(th) * cos(ph), sin(th) * sin(ph), cos(th))
            return (n * r, n, V2(u, v))
        }
        Mesher.orientToNormals(&m)
        return m
    }
    static let irisAngle: Float = 0.56
    static func iris() -> Mesh {
        let r = HeadModel.eyeRadius + 0.0012
        let st = sin(irisAngle)
        var m = Mesher.grid(nu: 64, nv: 16, closedU: true) { u, v in
            let th = v * irisAngle, ph = u * 2 * Float.pi
            let n = V3(sin(th) * cos(ph), sin(th) * sin(ph), cos(th))
            let uv = V2(0.5 + 0.5 * n.x / st, 0.5 - 0.5 * n.y / st)
            return (n * r, n, uv)
        }
        Mesher.orientToNormals(&m)
        return m
    }
}

// MARK: - Face decals (mouth shapes) projected onto the head surface

enum Decals {
    static func project(_ head: SDF, nu: Int, nv: Int, offset: Float, _ xy: (Float, Float) -> V2) -> Mesh {
        var m = Mesher.grid(nu: nu, nv: nv) { u, v in
            let c = xy(u, v)
            if let (p, n) = rayHit(head, origin: V3(c.x, c.y, 1.0), dir: V3(0, 0, -1), maxDist: 2) {
                return (p + n * offset, n, V2(u, v))
            }
            return (V3(c.x, c.y, 0.4), V3(0, 0, 1), V2(u, v))
        }
        Mesher.orientToNormals(&m)
        return m
    }

    // Asymmetric open smile: his right corner (-x) lifts higher.
    static let xR: Float = -0.132, yR: Float = -0.243
    static let xL: Float = 0.116, yL: Float = -0.266
    static func smileX(_ u: Float) -> Float { mixf(xR, xL, u) }
    static func smileTop(_ u: Float) -> Float { mixf(yR, yL, u) - 0.013 * sin(Float.pi * u) }
    static func smileBot(_ u: Float) -> Float { mixf(yR, yL, u) - 0.086 * pow(sin(Float.pi * pow(u, 0.88)), 0.8) }

    static func smileInterior(_ head: SDF) -> Mesh {
        project(head, nu: 56, nv: 14, offset: 0.0025) { u, v in V2(smileX(u), mixf(smileTop(u), smileBot(u), v)) }
    }
    static func smileTeeth(_ head: SDF) -> Mesh {
        project(head, nu: 56, nv: 5, offset: 0.0042) { u, v in
            let uu = 0.03 + u * 0.94
            return V2(smileX(uu), mixf(smileTop(uu), smileBot(uu), v * 0.30))
        }
    }
    static func smileTongue(_ head: SDF) -> Mesh {
        project(head, nu: 40, nv: 8, offset: 0.0034) { u, v in
            let uu = 0.20 + u * 0.66
            let vt = 1 - 0.40 * pow(sin(Float.pi * u), 0.6)
            let vv = mixf(vt, 0.97, v)
            return V2(smileX(uu), mixf(smileTop(uu), smileBot(uu), vv))
        }
    }

    // Thinking: closed mouth pushed to his left with one corner tucked up.
    static func thinkLine(_ head: SDF) -> Mesh {
        project(head, nu: 48, nv: 4, offset: 0.0028) { u, v in
            let x = mixf(-0.07, 0.105, u)
            let y = -0.282 - 0.006 * sin(Float.pi * u) + 0.022 * pow(u, 4)
            let t = 0.013 * pow(sin(Float.pi * u), 0.5) + 0.002
            return V2(x, y + (v - 0.5) * t)
        }
    }

    // Surprised: small open oval.
    static func ohInterior(_ head: SDF) -> Mesh {
        project(head, nu: 48, nv: 10, offset: 0.0025) { u, v in
            let a = u * 2 * Float.pi
            return V2(0.0 + 0.046 * v * cos(a), -0.296 + 0.060 * v * sin(a))
        }
    }
    static func ohTongue(_ head: SDF) -> Mesh {
        project(head, nu: 32, nv: 6, offset: 0.0034) { u, v in
            let a = u * 2 * Float.pi
            return V2(0.0 + 0.028 * v * cos(a), -0.327 + 0.017 * v * sin(a))
        }
    }
}
