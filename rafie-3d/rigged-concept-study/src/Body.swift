// Body.swift - hoodie (with hood, cords, pocket, folds), shorts, bare limbs, hands, sandals and backpack.
// World space: feet on y = 0, character faces +z, +x is the viewer's right when facing the camera.
import AppKit
import SceneKit
import simd

enum Body {
    static let headPivot = V3(0, 3.54, 0.035)
    static let headScale: Float = 1.16
    static let headRoll: Float = 0.05

    // ------------------------------------------------------------ pose (static, relaxed standing)
    struct Arm { var shoulder: V3; var elbow: V3; var wrist: V3; var hand: V3 }
    static func arm(_ s: Float) -> Arm {
        if s > 0 {
            return Arm(shoulder: V3(0.415, 2.96, 0), elbow: V3(0.545, 2.42, -0.03), wrist: V3(0.605, 1.90, 0.075), hand: V3(0.625, 1.50, 0.115))
        } else {
            return Arm(shoulder: V3(-0.415, 2.96, 0), elbow: V3(-0.545, 2.42, -0.02), wrist: V3(-0.600, 1.90, 0.095), hand: V3(-0.620, 1.50, 0.145))
        }
    }

    // ------------------------------------------------------------ hoodie
    static let loftY: [Float] = [1.86, 1.95, 2.30, 2.65, 2.90, 2.98, 3.04]
    static let loftA: [Float] = [0.325, 0.345, 0.322, 0.355, 0.385, 0.300, 0.220]
    static let loftB: [Float] = [0.208, 0.214, 0.198, 0.212, 0.216, 0.190, 0.165]
    static let loftZ: [Float] = [0.00, 0.00, 0.005, 0.01, 0.0, -0.01, -0.03]

    static func torso(_ p: V3) -> Float {
        let y = p.y
        let a = tab(loftY, loftA, y), b = tab(loftY, loftB, y), cz = tab(loftY, loftZ, y)
        let e = (simd_length(V2(p.x / a, (p.z - cz) / b)) - 1) * min(a, b)
        let dv = max(1.86 - y, y - 3.04)
        return smax(e, dv, 0.07)
    }

    static func tubeAxis(_ a: V3, _ b: V3) -> V3 { norm(b - a) }

    static func sleeve(_ p0: V3, _ s: Float) -> Float {
        let A = arm(s)
        var d = sdChain(p0, [A.shoulder, A.elbow, A.wrist], [0.138, 0.114, 0.092], 0.04)
        // rib cuff
        let ax = tubeAxis(A.elbow, A.wrist)
        let cuffEnd = A.wrist + ax * 0.045
        d = smin(d, sdRoundCone(p0, A.wrist - ax * 0.05, cuffEnd, 0.096, 0.090), 0.02)
        // hollow end so the wrist can pass through
        let hole = sdCapsule(p0, A.wrist - ax * 0.02, A.wrist + ax * 0.5, 0.058)
        d = ssub(d, hole, 0.01)
        // sleeve ripples near the wrist, soft elbow bunching
        let t = dot3(p0 - A.elbow, ax)
        let tw = sstep(0.12, 0.40, t)
        d += 0.005 * sin(t * 44) * tw * (1 - sstep(0.44, 0.50, t))
        let te = abs(dot3(p0 - A.elbow, norm(A.shoulder - A.elbow)))
        d += 0.007 * sin(p0.y * 46 + p0.x * 8) * (1 - sstep(0.0, 0.16, te)) * 0.8
        return d
    }

    static func hoodRing(_ p: V3) -> Float {
        // rolled hood: a ring around the neck, lower in front and thick at the back (hood bunched behind the neck)
        let sheared = V3(p.x, p.y + 0.30 * (p.z + 0.03), p.z)
        let q = sheared - V3(0, 3.00, -0.03)
        var ring = sdTorus(q, 0.215, 0.080)
        let bag = sdEllipsoid(p, V3(0, 3.00, -0.21), V3(0.27, 0.20, 0.14))
        ring = smin(ring, bag, 0.10)
        return ring
    }

    static func hoodie(_ p: V3) -> Float {
        var d = torso(p)
        for s: Float in [1, -1] { d = smin(d, sleeve(p, s), 0.06) }
        d = smin(d, hoodRing(p), 0.07)
        // neck hole through the hood ring + torso top
        d = ssub(d, sdCapsule(p, V3(0, 2.86, -0.03), V3(0, 3.6, -0.045), 0.122), 0.03)
        // lower, wider neckline in front
        // kangaroo pocket
        let pk = p - V3(0, 2.18, 0.205)
        let pocket = sdRoundBox(pk, V3(0.205, 0.105, 0.016), 0.028) - 0.004
        let pocketMask = sdRoundBox(pk, V3(0.30, 0.15, 0.20), 0.05)
        d = smin(d, max(pocket, pocketMask), 0.016)
        // pocket opening slits
        for sx: Float in [1, -1] {
            let slit = sdCapsule(p, V3(0.195 * sx, 2.255, 0.230), V3(0.118 * sx, 2.118, 0.244), 0.006)
            d += 0.006 * exp(-pow(max(slit, 0), 2) / 0.00005) * (slit < 0.02 ? 1 : 0)
        }
        // hem band: ribbed
        let hemW = 1 - sstep(1.98, 2.05, p.y)
        d += hemW * 0.0012 * sin(atan2(p.x, p.z) * 24) * sstep(1.90, 1.98, p.y)
        d -= hemW * 0.006 * 0
        // torso wrinkles: waist bunching + soft diagonal creases from armpits
        let wf = sstep(2.12, 2.28, p.y) * (1 - sstep(2.50, 2.62, p.y))
        d += wf * 0.007 * sin(p.x * 21 + p.y * 34 + sin(p.z * 9) * 2.0)
        for sx: Float in [1, -1] {
            let ap = V3(0.34 * sx, 2.75, 0.1)
            let r = simd_length(p - ap)
            let ang = (p.x * sx - 0.34) * 30 + (p.y - 2.75) * 30
            d += 0.0055 * sin(ang) * (1 - sstep(0.12, 0.34, r)) * sstep(0.08, 0.18, p.z)
        }
        return d
    }

    static func cord(_ side: Float, _ hoodieF: @escaping SDF) -> SDF {
        // drawstring: conforming strip hanging from the hood opening down the chest
        let raw: [V3] = [V3(0.070 * side, 2.93, 0.225), V3(0.072 * side, 2.82, 0.245), V3(0.068 * side, 2.74, 0.25),
                         V3(0.075 * side, 2.60, 0.255), V3(0.072 * side, 2.50, 0.256)]
        var pts: [V3] = []
        for p in raw { pts.append(snapToSurface(hoodieF, p, offset: 0.012)) }
        let sm = catmullRom(pts, samples: 40)
        let rs = (0..<40).map { _ in Float(0.0125) }
        let end = sm[39]
        return { p in
            let tube = sdChain(p, sm, rs)
            let aglet = sdCapsule(p, end - V3(0, 0.0, 0), end - V3(0, 0.05, 0), 0.0175)
            return smin(tube, aglet, 0.01)
        }
    }

    // ------------------------------------------------------------ shorts
    static func shorts(_ p: V3) -> Float {
        var d = sdEllipsoid(p, V3(0, 1.80, 0.0), V3(0.322, 0.17, 0.200))
        for s: Float in [1, -1] {
            let top = V3(0.17 * s, 1.84, 0.0), hem = V3(0.185 * s, 1.12, 0.035)
            d = smin(d, sdRoundCone(p, top, hem, 0.198, 0.178), 0.08)
        }
        // wearing: soft vertical folds on the legs, hem bunch
        let fold = sin(atan2(p.x - 0.18 * (p.x > 0 ? 1 : -1), p.z - 0.03) * 7 + p.y * 3.0)
        d += 0.005 * fold * sstep(1.32, 1.55, p.y) * (1 - sstep(1.55, 1.8, p.y))
        d += 0.004 * sin(p.y * 48) * (1 - sstep(1.12, 1.22, p.y)) * 0.0
        d = smax(d, 1.22 - p.y, 0.015)
        // hollow legs
        for s: Float in [1, -1] {
            let cav = sdCapsule(p, V3(0.185 * s, 1.44, 0.035), V3(0.185 * s, 0.9, 0.035), 0.150)
            d = ssub(d, cav, 0.02)
        }
        return d
    }

    // ------------------------------------------------------------ bare legs, feet
    static func footFrame(_ s: Float) -> (origin: V3, yaw: Float) { (V3(0.195 * s, 0, 0.0), 0.16 * s) }

    static func leg(_ p: V3, _ s: Float) -> Float {
        let hx = 0.19 * s
        var d = sdRoundCone(p, V3(hx * 0.9, 1.9, 0.0), V3(hx, 1.03, 0.04), 0.115, 0.085)
        // knee
        d = smin(d, sdSphere(p, V3(hx, 1.02, 0.05), 0.088), 0.05)
        // shin down to the ankle
        d = smin(d, sdRoundCone(p, V3(hx, 1.0, 0.04), V3(hx, 0.24, 0.0), 0.083, 0.050), 0.06)
        // calf
        d = smin(d, sdEllipsoid(p, V3(hx, 0.68, -0.028), V3(0.076, 0.185, 0.082)), 0.06)
        // ankle bones
        d = smin(d, sdSphere(p, V3(hx - 0.045 * s, 0.17, -0.005), 0.030), 0.025)
        d = smin(d, sdSphere(p, V3(hx + 0.045 * s, 0.19, -0.005), 0.028), 0.025)
        // foot, in a rotated local frame
        let f = footFrame(s)
        let q = rotY(-f.yaw) * (p - f.origin)       // local: toe along +z, x outward = +s
        let qs = V3(q.x * s, q.y, q.z)               // mirror so "big toe" is always at +x (inner side)
        d = smin(d, foot(qs), 0.03)
        return d
    }

    /// foot in local mirrored space: inner side (big toe) at -x? we use big toe at x = -0.045 (inner).
    static func foot(_ q: V3) -> Float {
        var d = sdRoundCone(q, V3(0, 0.22, -0.02), V3(0, 0.105, 0.24), 0.060, 0.072)
        d = smin(d, sdSphere(q, V3(0, 0.105, -0.115), 0.068), 0.05)  // heel
        d = smin(d, sdRoundCone(q, V3(0, 0.105, -0.115), V3(0, 0.09, 0.14), 0.066, 0.075), 0.05)
        // toes: big toe is on the inner side (x negative in this local space)
        let toes: [(Float, Float, Float, Float)] = [(-0.052, 0.040, 0.395, 0.030), (-0.020, 0.036, 0.385, 0.023),
                                                    (0.010, 0.034, 0.368, 0.021), (0.037, 0.032, 0.345, 0.019), (0.061, 0.030, 0.318, 0.017)]
        for (x, y, z, r) in toes {
            d = smin(d, sdRoundCone(q, V3(x * 0.85, 0.085, 0.25), V3(x, y + 0.012, z), r * 1.15, r), 0.02)
        }
        // flatten the sole
        return max(d, 0.012 - q.y)
    }

    static func sole(_ p: V3, _ s: Float) -> Float {
        let f = footFrame(s)
        let q = rotY(-f.yaw) * (p - f.origin)
        func ell(_ cx: Float, _ cz: Float, _ rx: Float, _ rz: Float) -> Float {
            (simd_length(V2((q.x - cx) / rx, (q.z - cz) / rz)) - 1) * min(rx, rz)
        }
        let d2 = smin(ell(0, -0.115, 0.098, 0.118), ell(0.0, 0.215, 0.118, 0.215), 0.10)
        let yy = abs(q.y - 0.034) - 0.034
        let k: Float = 0.012
        let inside = min(max(d2, yy), 0)
        let out = simd_length(V2(max(d2 + k, 0), max(yy + k, 0)))
        return out + inside - k + 0.0
    }

    static func straps(_ p: V3, _ s: Float) -> Float {
        let f = footFrame(s)
        let q = rotY(-f.yaw) * (p - f.origin)
        // instep band across the foot
        func band(_ z0: Float, _ w: Float, _ cy: Float, _ ax: Float, _ ay: Float, _ off: Float) -> Float {
            let e = (simd_length(V2(q.x / ax, (q.y - cy) / ay)) - 1) * min(ax, ay)
            let shell = abs(e - off) - 0.011
            let cut = max(shell, abs(q.z - z0) - w)
            return smax(cut, 0.062 - q.y, 0.02)
        }
        var d = band(0.125, 0.048, 0.098, 0.110, 0.132, 0.0)
        d = smin(d, band(0.27, 0.030, 0.075, 0.105, 0.098, 0.0), 0.01)
        // heel/ankle strap ring
        var r = q - V3(0, 0.28, 0.0)
        r = rotX(-0.35) * r
        d = smin(d, max(sdTorus(r, 0.066, 0.015) , abs(r.y) - 0.030), 0.01)
        // side links sole -> ankle ring
        for sx: Float in [1, -1] {
            let link = sdChain(q, [V3(0.085 * sx, 0.05, -0.12), V3(0.088 * sx, 0.17, -0.07), V3(0.056 * sx, 0.27, -0.03)], [0.016, 0.014, 0.014])
            d = smin(d, link, 0.01)
        }
        // buckle accent block on the instep band
        d = smin(d, sdRoundBox(q - V3(0.085 * s * 0 + 0.0, 0.19, 0.125), V3(0.03, 0.014, 0.02), 0.008) , 0.0)
        return d
    }

    // ------------------------------------------------------------ hands
    static func hand(_ p: V3, _ s: Float) -> Float {
        let A = arm(s)
        var d = sdRoundCone(p, A.elbow + (A.wrist - A.elbow) * 0.55, A.wrist, 0.056, 0.047)
        // palm: rounded block; fingers curl slightly toward the thigh
        let c = A.wrist + V3(0.003 * s, -0.100, 0.004)
        d = smin(d, sdRoundBox(p - c, V3(0.038, 0.098, 0.068), 0.028), 0.03)
        let top = c + V3(0, -0.075, 0)
        let fz: [Float] = [0.050, 0.017, -0.017, -0.048]
        let fl: [Float] = [0.170, 0.186, 0.174, 0.140]
        for i in 0..<4 {
            let a = top + V3(0, 0, fz[i])
            let m = a + V3(0.004 * s * -1, -fl[i] * 0.55, 0.008)
            let b = m + V3(-0.012 * s, -fl[i] * 0.42, 0.030)
            d = smin(d, sdChain(p, [a, m, b], [0.0255, 0.0230, 0.0200], 0.01), 0.02)
        }
        // thumb on the front, pointing down and slightly forward
        let t0 = c + V3(0.0, 0.03, 0.045)
        let t1 = t0 + V3(0.004 * s, -0.060, 0.040)
        let t2 = t1 + V3(-0.004 * s, -0.050, 0.020)
        d = smin(d, sdChain(p, [t0, t1, t2], [0.030, 0.026, 0.022], 0.01), 0.02)
        return d
    }

    // ------------------------------------------------------------ backpack
    static func pack(_ p: V3) -> Float {
        let c = V3(0, 2.60, -0.355)
        var q = p - c
        // slight taper toward the top
        let taper = 1 - 0.07 * sstep(-0.35, 0.45, q.y)
        q.x /= taper
        var d = sdRoundBox(q, V3(0.285, 0.43, 0.15), 0.11)
        // bottom bulge
        d = smin(d, sdRoundBox(q - V3(0, -0.14, -0.01), V3(0.28, 0.25, 0.16), 0.12), 0.05)
        // zip seam along top and side
        d += 0.004 * exp(-pow(q.y - 0.32, 2) / 0.00004) * sstep(-0.05, 0.0, q.z)
        return d
    }

    static func packPocket(_ p: V3) -> Float {
        var q = p - V3(0, 2.46, -0.525)
        q.x *= 1.0
        var d = sdRoundBox(q, V3(0.215, 0.165, 0.045), 0.05)
        d = max(d, -(sdCapsule(p, V3(-0.17, 2.585, -0.575), V3(0.17, 2.585, -0.575), 0.006)) )
        return d
    }

    static func packHandle(_ p: V3) -> Float {
        var q = p - V3(0, 3.03, -0.37)
        q = rotX(Float.pi / 2) * q
        let d = max(sdTorus(q, 0.075, 0.016), -(q.z + 0.0) - 0.0)
        return d
    }

    static func strap(_ s: Float, _ hoodieF: @escaping SDF) -> SDF {
        // pack top -> over the shoulder -> down the chest -> under the arm -> pack bottom
        let raw: [V3] = [V3(0.21 * s, 2.95, -0.40), V3(0.235 * s, 3.17, -0.22), V3(0.235 * s, 3.20, -0.02), V3(0.235 * s, 3.08, 0.17),
                         V3(0.255 * s, 2.80, 0.235), V3(0.285 * s, 2.52, 0.20), V3(0.325 * s, 2.28, 0.10), V3(0.335 * s, 2.12, -0.06), V3(0.30 * s, 2.00, -0.28)]
        var pts: [V3] = []
        for (i, r) in raw.enumerated() {
            if i == 0 || i == raw.count - 1 { pts.append(r) } else { pts.append(snapToSurface(hoodieF, r, offset: 0.012)) }
        }
        let sm = catmullRom(pts, samples: 90)
        let rs = (0..<90).map { _ in Float(0.038) }
        return { p in
            let tube = sdChain(p, sm, rs)
            // flatten: only keep the part within a thin shell of the cloth
            return smax(tube, hoodieF(p) - 0.024, 0.010)
        }
    }

    // ------------------------------------------------------------ assemble
    static func build(q: Float) -> SCNNode {
        let node = SCNNode(); node.name = "body"
        let hf: SDF = { hoodie($0) }

        node.addChildNode(meshNode("hoodie", hf, lo: V3(-0.78, 1.82, -0.52), hi: V3(0.78, 3.42, 0.46), h: 0.0125 * q, material: Mats.hoodie()))
        for s: Float in [1, -1] {
            let n = s > 0 ? "R_viewer" : "L_viewer"
            node.addChildNode(meshNode("hoodie_cord_" + n, cord(s, hf), lo: V3(-0.3, 2.35, 0.1), hi: V3(0.3, 3.2, 0.34), h: 0.0045 * q, material: Mats.cord()))
            node.addChildNode(meshNode("hand_" + n, { hand($0, s) }, lo: V3(s > 0 ? 0.40 : -0.80, 1.30, -0.15), hi: V3(s > 0 ? 0.80 : -0.40, 2.00, 0.35), h: 0.0055 * q, material: Mats.bodySkin()))
            node.addChildNode(meshNode("leg_" + n, { leg($0, s) }, lo: V3(s > 0 ? 0.0 : -0.5, 0.0, -0.3), hi: V3(s > 0 ? 0.5 : 0.0, 1.95, 0.55), h: 0.0085 * q, material: Mats.bodySkin()))
            node.addChildNode(meshNode("sandal_sole_" + n, { sole($0, s) }, lo: V3(s > 0 ? 0.0 : -0.5, -0.02, -0.4), hi: V3(s > 0 ? 0.5 : 0.0, 0.1, 0.65), h: 0.007 * q, material: Mats.sole()))
            node.addChildNode(meshNode("sandal_straps_" + n, { straps($0, s) }, lo: V3(s > 0 ? 0.0 : -0.5, 0.0, -0.3), hi: V3(s > 0 ? 0.5 : 0.0, 0.5, 0.5), h: 0.0045 * q, material: Mats.strap()))
            node.addChildNode(meshNode("backpack_strap_" + n, strap(s, hf), lo: V3(-0.5, 1.9, -0.55), hi: V3(0.5, 3.3, 0.40), h: 0.0075 * q, material: Mats.backpackTrim()))
        }
        node.addChildNode(meshNode("shorts", { shorts($0) }, lo: V3(-0.5, 1.15, -0.35), hi: V3(0.5, 2.1, 0.40), h: 0.0100 * q, material: Mats.shorts()))
        node.addChildNode(meshNode("backpack", { pack($0) }, lo: V3(-0.45, 2.05, -0.62), hi: V3(0.45, 3.15, -0.1), h: 0.0095 * q, material: Mats.backpack()))
        node.addChildNode(meshNode("backpack_pocket", { packPocket($0) }, lo: V3(-0.3, 2.25, -0.62), hi: V3(0.3, 2.7, -0.40), h: 0.0075 * q, material: Mats.backpackTrim()))
        node.addChildNode(meshNode("backpack_handle", { packHandle($0) }, lo: V3(-0.12, 2.95, -0.52), hi: V3(0.12, 3.15, -0.2), h: 0.005 * q, material: Mats.backpackTrim()))
        return node
    }
}
