// Head.swift - face, eyes, brows, lips, mouth interior, glasses and hair, all in HEAD-LOCAL space
// (origin = centre of skull, +y up, +z forward, +x = viewer's right when facing the camera).
// Rebuilt for the rigged study: rounder, softer face targeting the image concept, a carved mouth slot and
// eye almonds that the FaceRig (Face.swift) can open and close.
import AppKit
import SceneKit
import simd

enum Head {
    /// build the previous hair too (hidden) so the comparison can toggle it; removed again before the scene is saved
    nonisolated(unsafe) static var buildV1Hair = false
    static let eyeC = Lm.eyeBall
    static let eyeR: Float = 0.058

    // ------------------------------------------------------------ skin (rest pose)
    static func skin(_ p0: V3, slot: Bool = true, eyes: Bool = true) -> Float {
        let p = V3(abs(p0.x), p0.y, p0.z)
        // cranium + round face mass
        var d = sdEllipsoid(p, V3(0, 0.050, -0.020), V3(0.254, 0.262, 0.268))
        d = smin(d, sdEllipsoid(p, V3(0, -0.080, 0.048), V3(0.203, 0.212, 0.205)), 0.09)
        // soft short jaw to a small round chin
        d = smin(d, sdRoundCone(p, V3(0.108, -0.112, -0.005), V3(0.036, -0.222, 0.138), 0.088, 0.054), 0.09)
        d = smin(d, sdSphere(p, V3(0, -0.226, 0.140), 0.052), 0.05)
        // full round cheeks
        d = smin(d, sdSphere(p, V3(0.120, -0.098, 0.142), 0.066), 0.08)
        // brow ridge, soft
        d = smin(d, sdCapsule(p, V3(0.02, 0.082, 0.220), V3(0.180, 0.086, 0.165), 0.030), 0.05)
        // small rounded nose with soft wings
        var nose = sdRoundCone(p, V3(0, 0.020, 0.234), V3(0, -0.078, 0.286), 0.020, 0.028)
        nose = smin(nose, sdSphere(p, V3(0, -0.082, 0.290), 0.029), 0.03)
        nose = smin(nose, sdSphere(p, V3(0.026, -0.090, 0.268), 0.019), 0.03)
        d = smin(d, nose, 0.04)
        d += 0.0055 * exp(-pow(simd_length(V3(p.x - 0.016, p.y + 0.100, p.z - 0.284)), 2) / 0.00016)   // nostril dimple
        // lips: two soft pads that the mouth slot then divides
        let ym = Lm.mouthY(0)
        d = smin(d, sdEllipsoid(p, V3(0, ym + 0.013, 0.222), V3(0.062, 0.0185, 0.036)), 0.026)
        d = smin(d, sdEllipsoid(p, V3(0, ym - 0.016, 0.218), V3(0.054, 0.0220, 0.036)), 0.026)
        d = smin(d, sdEllipsoid(p, V3(0, -0.208, 0.190), V3(0.036, 0.020, 0.028)), 0.03)   // chin pad
        // ears: a little proud, rounded
        let ec = V3(0.246, -0.020, -0.028)
        var e = p - ec
        e = rotZ(-0.10) * (rotY(0.36) * e)
        var ear = sdEllipsoid(e, V3(0, 0, 0), V3(0.015, 0.064, 0.042))
        ear = ssub(ear, sdEllipsoid(e, V3(-0.017, -0.004, 0.004), V3(0.019, 0.038, 0.021)), 0.016)
        d = smin(d, ear, 0.03)
        // short neck
        d = smin(d, sdRoundCone(p, V3(0, -0.15, -0.045), V3(0, -0.50, -0.07), 0.106, 0.118), 0.1)
        // eyelids: lid sphere blended into the face, almond opening carved down to the eyeball (separate node)
        if eyes {
            d = smin(d, sdSphere(p, eyeC, eyeR + 0.009), 0.02)
            let (u, v) = Lm.eyeLocal(p.x, p.y)
            let e2 = (simd_length(V2(u / Lm.almA, v / Lm.almB)) - 1) * Lm.almB
            d = ssub(d, smax(e2, 0.17 - p.z, 0.006), 0.008)
        }
        // mouth slot: opens in the rest mesh so the jaw can open it; lip_seal closes it for the neutral pose
        if slot {
            let t = p.x / Lm.mouthHalfW
            let e3 = (simd_length(V2(t, (p.y - Lm.mouthY(p.x)) / (Lm.mouthHH * 1.15))) - 1) * Lm.mouthHH
            d = ssub(d, smax(e3, 0.10 - p.z, 0.004), 0.0035)
        }
        // soft creases: upper-lid fold, nasolabial
        d += groove(p, eyeFold, width: 0.007, depth: 0.0035)
        d += groove(p, nasolabial, width: 0.014, depth: 0.0018)
        return d
    }

    @inline(__always) static func groove(_ p: V3, _ curve: [V2], width: Float, depth: Float) -> Float {
        let d = dist2Poly(V2(p.x, p.y), curve)
        let w = exp(-(d * d) / (width * width))
        return depth * w * sstep(0.10, 0.18, p.z)
    }
    static let eyeFold: [V2] = [V2(0.058, 0.046), V2(0.100, 0.058), V2(0.145, 0.050), V2(0.168, 0.030)]
    static let nasolabial: [V2] = [V2(0.068, -0.108), V2(0.092, -0.140), V2(0.096, -0.165)]

    /// Thin colour overlay hugging the skin (brows, lash line)
    static func overlay(_ region: @escaping SDF, dil: Float) -> SDF {
        return { p in max(skin(p) - dil, region(p)) }
    }

    static func surfaceZ(_ x: Float, _ y: Float) -> Float {
        if let (p, _) = rayHit({ skin($0, slot: false, eyes: false) }, origin: V3(x, y, 0.5), dir: V3(0, 0, -1), maxDist: 1) { return p.z }
        return 0.2
    }

    static func browPts(_ side: Float) -> ([V3], [Float]) {
        let raw: [(Float, Float, Float)] = [(0.050, 0.112, 0.0046), (0.088, 0.126, 0.0058), (0.128, 0.130, 0.0055),
                                            (0.170, 0.116, 0.0038), (0.194, 0.098, 0.0020)]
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
        return overlay(region, dil: 0.0052)
    }

    /// upper lash line hugging the top edge of the carved almond (same landmark as the carve and the blink deformer)
    static func lashField(_ side: Float) -> SDF {
        var pts: [V3] = []
        var rs: [Float] = []
        let n = 14
        for i in 0..<n {
            let f = Float(i) / Float(n - 1)
            let u = (-0.97 + 1.94 * f) * Lm.almA
            let v = Lm.eyeHalfHeight(u) + 0.0025
            let c = cos(Lm.tilt), s = sin(Lm.tilt)
            let x = Lm.eyeX + u * c - v * s, y = Lm.eyeY + u * s + v * c
            pts.append(V3(x * side, y, surfaceZ(x, y)))
            // heavier toward the outer corner for a soft lash wing
            rs.append(0.0030 + 0.0013 * sstep(0.35, 1.0, f) - 0.0010 * (1 - sstep(0.0, 0.2, f)))
        }
        let region: SDF = { p in sdChain(p, pts, rs) }
        return { p in max(skin(p) - 0.0033, region(p)) }
    }

    // ------------------------------------------------------------ glasses (thin practical frames, clear lenses)
    static let lensC = V2(0.114, 0.002)
    static let lensHalf = V2(0.079, 0.060)
    static let lensRad: Float = 0.036
    static let frameZ: Float = 0.268

    @inline(__always) static func wrapZ(_ x: Float) -> Float {
        let o = max(abs(x) - 0.06, 0)
        return frameZ - 2.6 * o * o
    }

    static func glassesFrame(_ p0: V3) -> Float {
        let p = V3(abs(p0.x), p0.y, p0.z)
        let d2 = sdRR2(p.x - lensC.x, p.y - lensC.y, lensHalf.x, lensHalf.y, lensRad)
        let zc = wrapZ(p.x)
        var d = simd_length(V2(d2, p.z - zc)) - 0.0054
        d = smin(d, sdChain(p, [V3(0.0, 0.032, 0.291), V3(0.020, 0.034, 0.286), V3(0.032, 0.028, 0.278)], [0.0052, 0.0052, 0.0050]), 0.012)
        d = smin(d, sdEllipsoid(p, V3(0.030, -0.010, 0.264), V3(0.004, 0.014, 0.008)), 0.006)
        let tz = wrapZ(0.196)
        let temple: [V3] = [V3(0.196, 0.034, tz), V3(0.226, 0.042, 0.15), V3(0.256, 0.042, 0.02),
                            V3(0.2665, 0.032, -0.040), V3(0.262, -0.008, -0.072), V3(0.254, -0.042, -0.078)]
        let tr: [Float] = [0.0052, 0.0048, 0.0048, 0.0046, 0.0044, 0.0040]
        d = smin(d, sdChain(p, temple, tr), 0.010)
        return d
    }

    static func glassesLens(_ p0: V3) -> Float {
        let p = V3(abs(p0.x), p0.y, p0.z)
        let d2 = sdRR2(p.x - lensC.x, p.y - lensC.y, lensHalf.x, lensHalf.y, lensRad) + 0.003
        let zc = wrapZ(p.x)
        return max(d2, abs(p.z - zc) - 0.0024)
    }

    // ------------------------------------------------------------ hair: soft, voluminous, messy, swept
    static let hairCenter = V3(0, 0.050, -0.020)
    static let hairRad = V3(0.266, 0.300, 0.292)

    static func hairLine(_ x: Float, _ z: Float) -> Float {
        let phi = atan2(abs(x), z)   // 0 front ... pi back
        let ks: [Float] = [0, 0.55, 1.05, 1.42, 1.85, 2.3, 2.8, 3.1416]
        let vs: [Float] = [0.160, 0.150, 0.080, 0.040, 0.000, -0.050, -0.130, -0.150]
        return tab(ks, vs, phi)
    }

    struct Clump { var phi: Float; var theta: Float; var len: Float; var sweep: V3; var r: Float; var r2: Float; var mirror: Bool; var clip: Bool = true }

    static let clumps: [Clump] = {
        var c: [Clump] = []
        var rng = RNG(41)
        // fringe: tapered locks falling across the forehead, swept toward the viewer's right, uneven lengths
        let fr: [(Float, Float, Float)] = [(-0.92, 0.70, 0.07), (-0.62, 0.74, 0.10), (-0.30, 0.76, 0.13), (0.02, 0.78, 0.12),
                                           (0.34, 0.78, 0.16), (0.66, 0.74, 0.12), (0.94, 0.68, 0.10)]
        for (i, (ph, th, ln)) in fr.enumerated() {
            c.append(Clump(phi: ph, theta: th, len: ln + rng.range(-0.008, 0.012),
                           sweep: V3(1.1 - 0.09 * Float(i), -0.95, 0.55), r: 0.040, r2: 0.014, mirror: false, clip: false))
        }
        // crown: soft swept tufts with tapered tips, mostly flowing to the viewer's right, some rising
        let ring: [(Float, Float)] = [(0.5, 1.32), (1.6, 1.25), (2.7, 1.3), (3.8, 1.25), (4.9, 1.3), (5.8, 1.25),
                                      (1.0, 1.05), (2.2, 1.05), (3.4, 1.05), (4.5, 1.05), (5.4, 1.05), (0.0, 1.5), (3.0, 1.45), (4.0, 1.5), (2.0, 1.5),
                                      (0.35, 0.98), (5.9, 0.98), (1.5, 0.92), (4.9, 0.92), (0.9, 1.4), (5.2, 1.4)]
        for (ph, th) in ring {
            let a = ph + rng.range(-0.12, 0.12)
            let flow = V3(0.55 + rng.range(-0.35, 0.40), 0.55 + rng.range(-0.25, 0.45), rng.range(-0.50, 0.15))
            c.append(Clump(phi: a, theta: th, len: rng.range(0.045, 0.075), sweep: flow, r: 0.050, r2: 0.026, mirror: false))
        }
        // sides and back, mirrored (short, ears stay visible)
        for (ph, th, l) in [(1.10, 0.60, 0.05), (1.50, 0.58, 0.05), (1.95, 0.45, 0.06), (2.45, 0.25, 0.06), (2.9, 0.05, 0.06), (3.1, -0.1, 0.05)] as [(Float, Float, Float)] {
            c.append(Clump(phi: ph, theta: th, len: l + rng.range(0, 0.015), sweep: V3(0, -0.9, -0.25), r: 0.040, r2: 0.020, mirror: true))
        }
        return c
    }()

    static func clumpEnds(_ cl: Clump, side: Float) -> (V3, V3) {
        let ph = cl.phi
        var d = V3(sin(ph) * cos(cl.theta), sin(cl.theta), cos(ph) * cos(cl.theta))
        var sw = cl.sweep
        if cl.mirror { d.x *= side; sw.x *= side }
        let root = hairCenter + d * (1.0 / simd_length(d / hairRad)) * 0.90
        let tip = root + norm(d * 0.7 + sw) * cl.len
        return (root, tip)
    }

    /// PREVIOUS hair (v1, chunky tufts). Kept only so the old-vs-new comparison renders from the same code.
    static func hairV1(_ p: V3) -> Float {
        let hl = hairLine(p.x, p.z) - p.y
        var d = smax(sdEllipsoid(p, hairCenter, hairRad), hl, 0.02)
        for cl in clumps {
            for side: Float in (cl.mirror ? [1, -1] : [1]) {
                let (a, b) = clumpEnds(cl, side: side)
                if min(len(p - a), len(p - b)) > 0.22 { continue }
                let s = sdRoundCone(p, a, b, cl.r, cl.r2)
                d = smin(d, cl.clip ? smax(s, hl - 0.012, 0.015) : smax(s, 0.150 - p.y, 0.010), 0.036)
            }
        }
        return d
    }

    // ------------------------------------------------------------ eyes (separate nodes, transform-driven gaze)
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
        func dome() -> SCNSphere { let s = SCNSphere(radius: 1); s.segmentCount = 40; return s }
        add("iris_rim", dome(), Mats.irisRim(), V3(0, 0, R - 0.0035), V3(0.0290, 0.0290, 0.0080))
        add("iris", dome(), Mats.iris(), V3(0, 0, R - 0.0020), V3(0.0256, 0.0256, 0.0080))
        add("pupil", dome(), Mats.pupil(), V3(0, 0, R + 0.0014), V3(0.0116, 0.0116, 0.0056))
        let hl = SCNSphere(radius: 1); hl.segmentCount = 16
        add("catchlight", hl, Mats.catchlight(), V3(-0.0082, 0.0090, R + 0.0030), V3(0.0056, 0.0056, 0.0024))
        let hl2 = SCNSphere(radius: 1); hl2.segmentCount = 12
        add("catchlight_small", hl2, Mats.catchlight(), V3(0.0095, -0.0100, R + 0.0026), V3(0.0028, 0.0028, 0.0016))
        return eye
    }

    // ------------------------------------------------------------ mouth interior parts
    static func upperTeeth(_ mz: Float) -> SDF {
        return { p in
            let ax = abs(p.x)
            let zc = mz - 0.022 - 2.4 * ax * ax
            let yc = Lm.mouthY(min(ax, 0.07)) - 0.0105
            return sdRoundBox(V3(max(ax - 0.0, 0), p.y - yc, p.z - zc) - V3(0, 0, 0), V3(0.056, 0.0075, 0.0036), 0.0032)
        }
    }
    static func lowerTeeth(_ mz: Float) -> SDF {
        return { p in
            let ax = abs(p.x)
            let zc = mz - 0.024 - 2.6 * ax * ax
            let yc = Lm.mouthY(min(ax, 0.07)) + 0.0095
            return sdRoundBox(V3(ax, p.y - yc, p.z - zc), V3(0.048, 0.0058, 0.0034), 0.0030)
        }
    }
    static func tongue(_ mz: Float) -> SDF {
        return { p in
            sdEllipsoid(p, V3(0, Lm.mouthY(0) - 0.016, mz - 0.044), V3(0.044, 0.011, 0.030))
        }
    }

    // ------------------------------------------------------------ assemble
    static func build(q: Float) -> (SCNNode, FaceRig) {
        let node = SCNNode(); node.name = "head"
        let t0 = Date()
        // --- skin: one mesh, three materials by element (skin / mouth interior), rest-pose uv = (x, y) for the paint shader
        var m = Mesher.polygonize({ skin($0) }, lo: V3(-0.34, -0.56, -0.34), hi: V3(0.34, 0.31, 0.38), h: 0.0043 * q, label: "head_skin")
        // hair-v2 fix: the lip/blush paint is driven by (x, y) only, so it also painted the back of the head at mouth height; push back vertices out of the paint range
        m.uvs = m.positions.map { $0.z < 0.02 ? V2($0.x + 5, $0.y) : V2($0.x, $0.y) }
        var skinIdx: [UInt32] = [], mouthIdx: [UInt32] = []
        let mz = surfaceZ(0, Lm.mouthY(0))
        var i = 0
        while i + 2 < m.indices.count {
            let a = m.positions[Int(m.indices[i])], b = m.positions[Int(m.indices[i + 1])], c = m.positions[Int(m.indices[i + 2])]
            let cen = (a + b + c) / 3
            var inside = false
            if abs(cen.x) < 0.098 && cen.z > 0.05 {   // hair-v2 fix: parent also matched back-of-neck triangles at mouth height (dark patch at the nape)
                let dy = cen.y - Lm.mouthY(min(abs(cen.x), Lm.mouthHalfW))
                if abs(dy) < 0.04 && cen.z < surfaceZ(cen.x, cen.y) - 0.006 { inside = true }
            }
            if inside { mouthIdx += [m.indices[i], m.indices[i + 1], m.indices[i + 2]] }
            else { skinIdx += [m.indices[i], m.indices[i + 1], m.indices[i + 2]] }
            i += 3
        }
        let skinNode = SCNNode(geometry: makeGeometry(m, elements: [skinIdx, mouthIdx]))
        skinNode.name = "head_skin"
        skinNode.geometry?.name = "head_skin_geometry"
        skinNode.geometry?.materials = [Mats.skin(), Mats.mouthInside()]
        FaceRig.installMorphs(on: skinNode, mesh: m, elements: [skinIdx, mouthIdx], targets: Deform.names, uvs: m.uvs)
        skinNode.geometry?.materials = [Mats.skin(), Mats.mouthInside()]
        node.addChildNode(skinNode)

        // --- brows and lashes: thin overlay meshes that carry the same morph targets, so they follow the face exactly
        func overlayNode(_ name: String, _ f: @escaping SDF, lo: V3, hi: V3, h: Float, mat: SCNMaterial) {
            let mm = Mesher.polygonize(f, lo: lo, hi: hi, h: h, label: name)
            let n = SCNNode(geometry: makeGeometry(mm, elements: [mm.indices]))
            n.name = name; n.geometry?.name = name + "_geometry"
            n.geometry?.materials = [mat]
            n.castsShadow = false
            FaceRig.installMorphs(on: n, mesh: mm, elements: [mm.indices], targets: Deform.names)
            n.geometry?.materials = [mat]
            node.addChildNode(n)
        }
        for s: Float in [1, -1] {
            let tag = s > 0 ? "R_viewer" : "L_viewer"
            overlayNode("brow_" + tag, browField(s), lo: V3(s > 0 ? 0.03 : -0.22, 0.07, 0.12), hi: V3(s > 0 ? 0.22 : -0.03, 0.16, 0.30), h: 0.0024 * q, mat: Mats.brow())
            overlayNode("lash_" + tag, lashField(s), lo: V3(s > 0 ? 0.03 : -0.19, -0.04, 0.12), hi: V3(s > 0 ? 0.19 : -0.03, 0.06, 0.30), h: 0.0020 * q, mat: Mats.brow())
            node.addChildNode(eyeNodes(side: s))
        }

        // --- mouth interior: upper teeth fixed to the skull, lower teeth + tongue ride the jaw pivot
        node.addChildNode(meshNode("teeth_upper", upperTeeth(mz), lo: V3(-0.08, -0.21, mz - 0.07), hi: V3(0.08, -0.14, mz), h: 0.0021 * q, material: Mats.teeth(), shadow: false))
        let jaw = SCNNode(); jaw.name = "rig_jaw_pivot"; jaw.simdPosition = Lm.jawHinge
        node.addChildNode(jaw)
        for (nm, f, lo, hi, mat) in [("teeth_lower", lowerTeeth(mz), V3(-0.07, -0.20, mz - 0.07), V3(0.07, -0.15, mz), Mats.teeth()),
                                     ("tongue", tongue(mz), V3(-0.06, -0.21, mz - 0.09), V3(0.06, -0.15, mz - 0.01), Mats.tongue())] as [(String, SDF, V3, V3, SCNMaterial)] {
            let n = meshNode(nm, f, lo: lo, hi: hi, h: 0.0021 * q, material: mat, shadow: false)
            n.simdPosition = -Lm.jawHinge
            jaw.addChildNode(n)
        }

        // --- hair and glasses are rigid parts: glasses stay fixed to the skull whatever the face does
        // hair v2 (current): one integrated mesh, rigid on the head. v1 is only built for the comparison (see main.swift).
        node.addChildNode(meshNode("hair", { HairV2.hair($0) }, lo: V3(-0.40, -0.20, -0.42), hi: V3(0.40, 0.50, 0.40),
                                   h: 0.0050 * q, material: Mats.hairV2()))
        if buildV1Hair {
            let old = meshNode("hair_v1_reference", { hairV1($0) }, lo: V3(-0.40, -0.20, -0.40), hi: V3(0.40, 0.46, 0.40),
                               h: 0.0075 * q, material: Mats.hair())
            old.isHidden = true
            node.addChildNode(old)
        }
        let frame = meshNode("glasses_frame", { glassesFrame($0) }, lo: V3(-0.30, -0.12, -0.12), hi: V3(0.30, 0.12, 0.34),
                             h: 0.0028 * q, material: Mats.glasses())
        node.addChildNode(frame)
        let lens = meshNode("glasses_lenses", { glassesLens($0) }, lo: V3(-0.25, -0.12, 0.1), hi: V3(0.25, 0.12, 0.34),
                            h: 0.0025 * q, material: Mats.lens(), shadow: false)
        lens.renderingOrder = 20
        node.addChildNode(lens)
        print(String(format: "head built in %.1fs", Date().timeIntervalSince(t0)))
        let rig = FaceRig(head: node)
        return (node, rig)
    }
}
