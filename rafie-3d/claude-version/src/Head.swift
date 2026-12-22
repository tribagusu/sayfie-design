// Head.swift - face, eyes, brows, lips, glasses and hair, all in HEAD-LOCAL space
// (origin = centre of skull, +y up, +z forward, +x = viewer's right when facing the camera).
import AppKit
import SceneKit
import simd

enum Head {
    // ------------------------------------------------------------ skin
    static let eyeC = V3(0.108, -0.004, 0.188)   // eyeball centre (right side, x>0)
    static let eyeR: Float = 0.058

    /// Surface-conforming groove: shifts the field inward near a 2D curve, on the front of the face only.
    @inline(__always) static func groove(_ p: V3, _ curve: [V2], width: Float, depth: Float) -> Float {
        let d = dist2Poly(V2(p.x, p.y), curve)
        let w = exp(-(d * d) / (width * width))
        return depth * w * sstep(0.10, 0.18, p.z)
    }

    static let mouthCurve: [V2] = (0...12).map { i in
        let x = Float(i) / 12 * 0.072
        return V2(x, -0.176 + 2.4 * x * x)
    }
    static let eyeFold: [V2] = [V2(0.058, 0.040), V2(0.100, 0.052), V2(0.145, 0.044), V2(0.168, 0.026)]
    static let nasolabial: [V2] = [V2(0.066, -0.108), V2(0.088, -0.140), V2(0.092, -0.165)]

    static func skin(_ p0: V3, openEyes: Bool = true) -> Float {
        let p = V3(abs(p0.x), p0.y, p0.z)
        // cranium + face mass
        var d = sdEllipsoid(p, V3(0, 0.045, -0.02), V3(0.246, 0.262, 0.268))
        d = smin(d, sdEllipsoid(p, V3(0, -0.088, 0.055), V3(0.200, 0.232, 0.200)), 0.08)
        // lean jaw to a soft chin
        d = smin(d, sdRoundCone(p, V3(0.128, -0.120, -0.01), V3(0.036, -0.248, 0.150), 0.088, 0.054), 0.09)
        d = smin(d, sdSphere(p, V3(0, -0.252, 0.150), 0.056), 0.05)
        // cheeks
        d = smin(d, sdSphere(p, V3(0.118, -0.108, 0.150), 0.060), 0.07)
        // brow ridge, soft
        d = smin(d, sdCapsule(p, V3(0.02, 0.080, 0.222), V3(0.180, 0.084, 0.165), 0.032), 0.05)
        // nose
        var nose = sdRoundCone(p, V3(0, 0.020, 0.236), V3(0, -0.082, 0.292), 0.022, 0.029)
        nose = smin(nose, sdSphere(p, V3(0, -0.085, 0.296), 0.030), 0.03)
        nose = smin(nose, sdSphere(p, V3(0.028, -0.090, 0.272), 0.020), 0.03)
        d = smin(d, nose, 0.04)
        d += 0.006 * exp(-pow(simd_length(V3(p.x - 0.017, p.y + 0.104, p.z - 0.288)), 2) / 0.00018)
        // upper-lip / philtrum mass and chin pad
        d = smin(d, sdEllipsoid(p, V3(0, -0.158, 0.212), V3(0.062, 0.026, 0.040)), 0.03)
        d = smin(d, sdEllipsoid(p, V3(0, -0.212, 0.200), V3(0.040, 0.022, 0.030)), 0.03)
        // ears
        let ec = V3(0.243, -0.022, -0.030)
        var e = p - ec
        e = rotZ(-0.12) * (rotY(0.30) * e)
        var ear = sdEllipsoid(e, V3(0, 0, 0), V3(0.014, 0.062, 0.040))
        ear = ssub(ear, sdEllipsoid(e, V3(-0.016, -0.004, 0.004), V3(0.018, 0.036, 0.020)), 0.016)
        d = smin(d, ear, 0.03)
        // neck
        d = smin(d, sdRoundCone(p, V3(0, -0.15, -0.045), V3(0, -0.58, -0.07), 0.112, 0.125), 0.1)
        // eyelids: a slightly larger lid sphere is blended into the face, then an almond opening is carved
        // down to the eyeball (which is a separate sphere that fills the hole)
        if openEyes {
            d = smin(d, sdSphere(p, eyeC, eyeR + 0.009), 0.02)
            var q = p - V3(0.108, -0.007, 0.30)
            q = rotZ(-0.10) * q
            let e2 = (simd_length(V2(q.x / 0.047, q.y / 0.026)) - 1) * 0.026
            d = ssub(d, smax(e2, 0.17 - p.z, 0.006), 0.008)
        }
        // grooves: mouth line, upper-lid fold, nasolabial
        d += groove(p, mouthCurve, width: 0.0045, depth: 0.011)
        d += groove(p, eyeFold, width: 0.006, depth: 0.0035)
        d += groove(p, nasolabial, width: 0.014, depth: 0.0016)
        return d
    }

    /// Thin colour overlay hugging the skin (brows, lips, lash line)
    static func overlay(_ region: @escaping SDF, dil: Float) -> SDF {
        return { p in max(skin(p) - dil, region(p)) }
    }

    static func surfaceZ(_ x: Float, _ y: Float) -> Float {
        if let (p, _) = rayHit({ skin($0) }, origin: V3(x, y, 0.5), dir: V3(0, 0, -1), maxDist: 1) { return p.z }
        return 0.2
    }

    static func lipsField() -> SDF {
        let region: SDF = { p in
            let x = abs(p.x)
            let cy = -0.176 + 2.4 * x * x
            let hw = 0.019 * sqrt(max(0, 1 - (x / 0.074) * (x / 0.074))) + 0.002
            let band = abs(p.y - (cy - 0.003)) - hw
            return max(max(band, x - 0.074), 0.12 - p.z)
        }
        return overlay(region, dil: 0.0045)
    }

    static func browPts(_ side: Float) -> ([V3], [Float]) {
        let raw: [(Float, Float, Float)] = [(0.052, 0.108, 0.0068), (0.090, 0.119, 0.0078), (0.130, 0.120, 0.0072),
                                            (0.172, 0.105, 0.0045), (0.196, 0.090, 0.0025)]
        var pts: [V3] = [], rs: [Float] = []
        for (x, y, r) in raw {
            pts.append(V3(x * side, y, surfaceZ(x, y)))
            rs.append(r)
        }
        return (pts, rs)
    }

    static func browField(_ side: Float) -> SDF {
        let (pts, rs) = browPts(side)
        let sm = catmullRom(pts, samples: 24)
        let rsm = (0..<24).map { i -> Float in
            let t = Float(i) / 23 * Float(rs.count - 1)
            let k = min(Int(t), rs.count - 2)
            return mixf(rs[k], rs[k + 1], t - Float(k))
        }
        let region: SDF = { p in sdChain(p, sm, rsm) }
        return overlay(region, dil: 0.0065)
    }

    /// upper lash line: a dark line along the upper lid edge
    static func lashField(_ side: Float) -> SDF {
        var pts: [V3] = []
        let raw: [(Float, Float)] = [(0.064, 0.004), (0.082, 0.017), (0.108, 0.022), (0.132, 0.018), (0.152, 0.008)]
        for (x, y) in raw { pts.append(V3(x * side, y, surfaceZ(x, y) + 0.004)) }
        let sm = catmullRom(pts, samples: 18)
        let rs = (0..<18).map { i -> Float in 0.0038 - 0.0012 * abs(Float(i) / 17 - 0.5) * 2 }
        let region: SDF = { p in sdChain(p, sm, rs) }
        return { p in max(skin(p) - 0.0035, region(p)) }
    }

    // ------------------------------------------------------------ glasses
    static let lensC = V2(0.113, 0.000)
    static let lensHalf = V2(0.084, 0.068)
    static let lensRad: Float = 0.040
    static let frameZ: Float = 0.266

    @inline(__always) static func wrapZ(_ x: Float) -> Float {
        let o = max(abs(x) - 0.06, 0)
        return frameZ - 2.6 * o * o
    }

    static func glassesFrame(_ p0: V3) -> Float {
        let p = V3(abs(p0.x), p0.y, p0.z)
        // rims
        let d2 = sdRR2(p.x - lensC.x, p.y - lensC.y, lensHalf.x, lensHalf.y, lensRad)
        let zc = wrapZ(p.x)
        var d = simd_length(V2(d2, p.z - zc)) - 0.0078
        // bridge: soft arch over the nose
        d = smin(d, sdChain(p, [V3(0.0, 0.030, 0.289), V3(0.020, 0.032, 0.284), V3(0.034, 0.026, 0.276)], [0.0075, 0.0075, 0.0070]), 0.015)
        // nose pads
        d = smin(d, sdEllipsoid(p, V3(0.030, -0.010, 0.262), V3(0.004, 0.014, 0.008)), 0.006)
        // end pieces + temples running back to the ear and hooking down behind it
        let tz = wrapZ(0.2)
        let temple: [V3] = [V3(0.198, 0.030, tz), V3(0.226, 0.040, 0.15), V3(0.252, 0.040, 0.02),
                            V3(0.2635, 0.030, -0.045), V3(0.258, -0.010, -0.075), V3(0.250, -0.045, -0.078)]
        let tr: [Float] = [0.0070, 0.0065, 0.0065, 0.0062, 0.0058, 0.0050]
        d = smin(d, sdChain(p, temple, tr), 0.012)
        return d
    }

    static func glassesLens(_ p0: V3) -> Float {
        let p = V3(abs(p0.x), p0.y, p0.z)
        let d2 = sdRR2(p.x - lensC.x, p.y - lensC.y, lensHalf.x, lensHalf.y, lensRad) + 0.004
        let zc = wrapZ(p.x)
        return max(d2, abs(p.z - zc) - 0.0030)
    }

    // ------------------------------------------------------------ hair
    static let hairCenter = V3(0, 0.045, -0.02)

    static func hairLine(_ x: Float, _ z: Float) -> Float {
        let phi = atan2(abs(x), z)   // 0 front ... pi back
        let ks: [Float] = [0, 0.55, 1.05, 1.42, 1.85, 2.3, 2.8, 3.1416]
        let vs: [Float] = [0.150, 0.146, 0.080, 0.062, 0.028, -0.040, -0.130, -0.150]
        return tab(ks, vs, phi)
    }

    struct Clump { var phi: Float; var theta: Float; var len: Float; var sweep: V3; var r: Float; var mirror: Bool }

    static let clumps: [Clump] = {
        var c: [Clump] = []
        var rng = RNG(11)
        // forehead fringe: soft locks swept toward the viewer's right and down
        let fr: [Float] = [-0.78, -0.50, -0.22, 0.06, 0.34, 0.62, 0.88]
        for (i, ph) in fr.enumerated() {
            c.append(Clump(phi: ph, theta: 0.80 + rng.range(-0.04, 0.04), len: 0.125 + rng.range(0, 0.03),
                           sweep: V3(0.75 - 0.05 * Float(i), -1.1, 0.45), r: 0.042, mirror: false))
        }
        // crown: overlapping swept tufts (flow toward the viewer's right and slightly back, with jitter)
        let ring: [(Float, Float)] = [(0.5, 1.32), (1.6, 1.25), (2.7, 1.3), (3.8, 1.25), (4.9, 1.3), (5.8, 1.25),
                                      (1.0, 1.05), (2.2, 1.05), (3.4, 1.05), (4.5, 1.05), (5.4, 1.05), (0.0, 1.5), (3.0, 1.45), (4.0, 1.5), (2.0, 1.5),
                                      (0.35, 0.95), (5.9, 0.95), (1.5, 0.9), (4.9, 0.9)]
        for (ph, th) in ring {
            let a = ph + rng.range(-0.12, 0.12)
            let flow = V3(0.55 + rng.range(-0.35, 0.35), 0.30 + rng.range(-0.2, 0.3), rng.range(-0.55, 0.15))
            c.append(Clump(phi: a, theta: th, len: rng.range(0.07, 0.10), sweep: flow, r: 0.050, mirror: false))
        }
        // sides and back, mirrored
        for (ph, th, l) in [(1.05, 0.62, 0.07), (1.45, 0.62, 0.07), (1.95, 0.45, 0.08), (2.45, 0.25, 0.08), (2.9, 0.05, 0.08), (3.1, -0.1, 0.07)] as [(Float, Float, Float)] {
            c.append(Clump(phi: ph, theta: th, len: l + rng.range(0, 0.02), sweep: V3(0, -0.9, -0.25), r: 0.040, mirror: true))
        }
        return c
    }()

    static func clumpEnds(_ cl: Clump, side: Float) -> (V3, V3) {
        // phi: azimuth from +z toward +x (side clumps mirror in x)
        let ph = cl.phi
        var d = V3(sin(ph) * cos(cl.theta), sin(cl.theta), cos(ph) * cos(cl.theta))
        var sw = cl.sweep
        if cl.mirror { d.x *= side; sw.x *= side }
        let rad = V3(0.258, 0.274, 0.284)
        let root = hairCenter + d * (1.0 / simd_length(d / rad)) * 0.90
        let tip = root + norm(d * 0.8 + sw) * cl.len
        return (root, tip)
    }

    static func hair(_ p: V3) -> Float {
        let hl = hairLine(p.x, p.z) - p.y
        var d = smax(sdEllipsoid(p, hairCenter, V3(0.258, 0.274, 0.284)), hl, 0.02)
        for cl in clumps {
            for side: Float in (cl.mirror ? [1, -1] : [1]) {
                let (a, b) = clumpEnds(cl, side: side)
                if min(len(p - a), len(p - b)) > 0.22 { continue }
                let s = sdRoundCone(p, a, b, cl.r, 0.020)
                d = smin(d, smax(s, hl - 0.012, 0.015), 0.030)
            }
        }
        return d
    }

    // ------------------------------------------------------------ eyes
    static func eyeNodes(side: Float) -> SCNNode {
        let eye = SCNNode()
        eye.name = side > 0 ? "eye_R_viewer" : "eye_L_viewer"
        eye.simdPosition = V3(eyeC.x * side, eyeC.y, eyeC.z)
        func add(_ name: String, _ g: SCNGeometry, _ m: SCNMaterial, _ pos: V3, _ scale: V3 = V3(1, 1, 1)) {
            g.materials = [m]
            let n = SCNNode(geometry: g); n.name = name
            n.simdPosition = pos; n.simdScale = scale
            n.castsShadow = false
            eye.addChildNode(n)
        }
        let ball = SCNSphere(radius: CGFloat(eyeR)); ball.segmentCount = 48
        add("sclera", ball, Mats.sclera(), .zero)
        let R = eyeR
        // irises are flat domes sitting on the ball front
        func dome(_ r: Float, _ thick: Float) -> SCNSphere { let s = SCNSphere(radius: 1); s.segmentCount = 40; return s }
        add("iris_rim", dome(1, 1), Mats.irisRim(), V3(0, 0, R - 0.0035), V3(0.0272, 0.0272, 0.0080))
        add("iris", dome(1, 1), Mats.iris(), V3(0, 0, R - 0.0020), V3(0.0238, 0.0238, 0.0080))
        add("pupil", dome(1, 1), Mats.pupil(), V3(0, 0, R + 0.0014), V3(0.0110, 0.0110, 0.0056))
        let hl = SCNSphere(radius: 1); hl.segmentCount = 16
        add("catchlight", hl, Mats.catchlight(), V3(-0.0075, 0.0085, R + 0.0030), V3(0.0052, 0.0052, 0.0024))
        return eye
    }

    // ------------------------------------------------------------ assemble
    static func build(q: Float) -> SCNNode {
        let node = SCNNode(); node.name = "head"
        let hs = 0.0075 * q
        node.addChildNode(meshNode("head_skin", { skin($0) }, lo: V3(-0.34, -0.62, -0.34), hi: V3(0.34, 0.31, 0.38),
                                   h: hs, material: Mats.skin()))
        node.addChildNode(meshNode("lips", lipsField(), lo: V3(-0.1, -0.22, 0.15), hi: V3(0.1, -0.13, 0.30), h: 0.0025 * q, material: Mats.lips(), shadow: false))
        for s: Float in [1, -1] {
            node.addChildNode(meshNode(s > 0 ? "brow_R_viewer" : "brow_L_viewer", browField(s),
                                       lo: V3(s > 0 ? 0.03 : -0.22, 0.07, 0.12), hi: V3(s > 0 ? 0.22 : -0.03, 0.15, 0.30),
                                       h: 0.0028 * q, material: Mats.brow(), shadow: false))
            node.addChildNode(meshNode(s > 0 ? "lash_R_viewer" : "lash_L_viewer", lashField(s),
                                       lo: V3(s > 0 ? 0.03 : -0.19, -0.02, 0.12), hi: V3(s > 0 ? 0.19 : -0.03, 0.05, 0.30),
                                       h: 0.0022 * q, material: Mats.brow(), shadow: false))
            node.addChildNode(eyeNodes(side: s))
        }
        node.addChildNode(meshNode("hair", { hair($0) }, lo: V3(-0.40, -0.20, -0.40), hi: V3(0.40, 0.46, 0.40),
                                   h: 0.0085 * q, material: Mats.hair()))
        let frame = meshNode("glasses_frame", { glassesFrame($0) }, lo: V3(-0.30, -0.12, -0.12), hi: V3(0.30, 0.12, 0.34),
                             h: 0.0032 * q, material: Mats.glasses())
        node.addChildNode(frame)
        let lens = meshNode("glasses_lenses", { glassesLens($0) }, lo: V3(-0.25, -0.12, 0.1), hi: V3(0.25, 0.12, 0.34),
                            h: 0.0025 * q, material: Mats.lens(), shadow: false)
        lens.renderingOrder = 20
        node.addChildNode(lens)
        return node
    }
}
