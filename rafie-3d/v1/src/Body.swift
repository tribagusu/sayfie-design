// Body.swift - Rafie's body and outfit as smooth implicit solids in character space
// (ground at y = 0, facing +z, character's left = +x). The hero pose is baked into these
// shapes: weight on his left leg, right hand raised in a wave, left hand gripping a strap.
import Foundation
import simd

struct BodyPose {
    var shoulderL = V3(0.46, 2.45, -0.03)
    var shoulderR = V3(-0.46, 2.48, -0.03)
    var elbowL = V3(0.67, 1.93, -0.10)
    var wristL = V3(0.37, 2.10, 0.27)
    var elbowR = V3(-0.85, 2.10, 0.08)
    var wristR = V3(-0.95, 2.59, 0.18)
    var hipL = V3(0.18, 1.48, 0.0)
    var hipR = V3(-0.18, 1.46, 0.0)
    var kneeL = V3(0.17, 0.83, 0.03)
    var ankleL = V3(0.16, 0.16, -0.01)
    var kneeR = V3(-0.25, 0.85, 0.09)
    var ankleR = V3(-0.31, 0.16, 0.03)
    var footYawL: Float = 0.14
    var footYawR: Float = -0.38
    var neckBase = V3(0, 2.60, -0.05)
}

struct HandParams {
    var frame: Frame
    var thumbSign: Float
    var curl: [Float]          // per joint curl (radians) applied to all fingers
    var curlScale: [Float]     // per finger multiplier (index, middle, ring, pinky)
    var spread: [Float]        // per finger spread angle
    var thumbClose: Float      // 0 open, 1 wrapped
    var scale: Float = 1.12
}

struct BodyModel {
    let pose: BodyPose
    let handL: HandParams
    let handR: HandParams

    init(pose: BodyPose = BodyPose()) {
        self.pose = pose
        // Right hand: open friendly wave, palm toward the viewer side.
        let fR = Frame(origin: pose.wristR, y: V3(-0.15, 1, 0.12), zHint: V3(-0.35, 0, 0.94))
        handR = HandParams(frame: fR, thumbSign: fR.basis.columns.0.x > 0 ? 1 : -1,
                           curl: [0.10, 0.10, 0.06], curlScale: [0.6, 0.8, 1.1, 1.4],
                           spread: [0.13, 0.04, -0.05, -0.15], thumbClose: 0.0)
        // Left hand: relaxed fist wrapped around the backpack strap, thumb on top.
        let fL = Frame(origin: pose.wristL, y: V3(-0.9, 0.3, 0.1), zHint: V3(0, 0, -1))
        handL = HandParams(frame: fL, thumbSign: fL.basis.columns.0.y >= 0 ? 1 : -1,
                           curl: [1.35, 1.45, 1.0], curlScale: [0.95, 1.0, 1.0, 1.0],
                           spread: [0.06, 0.02, -0.02, -0.06], thumbClose: 0.85)
    }

    // MARK: Torso

    func torso(_ p: V3) -> Float {
        var d = sdEllipsoid(p, V3(0, 2.25, -0.02), V3(0.415, 0.36, 0.25))
        d = smin(d, sdCapsule(p, V3(-0.385, 2.50, -0.04), V3(0.385, 2.47, -0.04), 0.13), 0.12)
        d = smin(d, sdSphere(p, pose.shoulderL, 0.115), 0.08)
        d = smin(d, sdSphere(p, pose.shoulderR, 0.115), 0.08)
        d = smin(d, sdEllipsoid(p, V3(0, 1.88, 0.0), V3(0.355, 0.34, 0.225)), 0.15)
        d = smin(d, sdEllipsoid(p, V3(0, 1.58, -0.01), V3(0.37, 0.2, 0.235)), 0.12)
        return d
    }

    func tee(_ p: V3) -> Float {
        var d = torso(p)
        d = smax(d, 1.47 - p.y, 0.02)
        d = ssub(d, sdCapsule(p, V3(0, 2.40, -0.08), V3(0, 3.0, -0.09), 0.142), 0.02)
        let c = p - V3(0, 2.635, -0.075)
        d = smin(d, sdTorus(c, 0.152, 0.021), 0.012)
        return d
    }

    func sleeve(_ p: V3, _ sh: V3, _ el: V3) -> Float {
        let dir = norm(el - sh)
        let a = sh - dir * 0.03
        let b = sh + dir * 0.30
        var s = sdRoundCone(p, a, b, 0.124, 0.113)
        s = max(s, dot3(p - b, dir))
        let cuff = max(sdCapsule(p, b - dir * 0.05, b, 0.119), dot3(p - b, dir))
        s = min(s, cuff)
        s = max(s, -sdCapsule(p, b - dir * 0.22, b + dir * 0.2, 0.092))
        return s
    }

    func overshirt(_ p: V3) -> Float {
        let t = torso(p)
        let drape: Float = 0.022 * sstep(1.95, 1.42, p.y)
        let outer = t - (0.045 + drape)
        let inner = t - (0.013 + drape * 0.8)
        var s = max(outer, -inner)
        s = smax(s, 1.40 - p.y, 0.012)
        s = ssub(s, sdCapsule(p, V3(0, 2.45, -0.08), V3(0, 3.0, -0.09), 0.172), 0.02)
        // open front
        let w: Float = 0.105 + 0.055 * sstep(2.15, 1.45, p.y) + 0.06 * sstep(2.22, 2.62, p.y)
        let open = max(abs(p.x) - w, -(p.z + 0.02))
        s = smax(s, -open, 0.008)
        // short sleeves
        s = smin(s, sleeve(p, pose.shoulderL, pose.elbowL), 0.04)
        s = smin(s, sleeve(p, pose.shoulderR, pose.elbowR), 0.04)
        // camp-collar lapels folded over the chest panels
        let lapLayer = max(t - (0.045 + 0.019), -(t - 0.038))
        let ax = abs(p.x)
        let tri = sdTriangle2D(V2(ax, p.y), V2(0.158, 2.665), V2(0.105, 2.20), V2(0.33, 2.47)) - 0.012
        var lap = max(lapLayer, tri)
        lap = max(lap, -p.z)
        s = min(s, lap)
        // collar band around the back of the neck
        let r = simd_length(V2(p.x, p.z + 0.08))
        var band = sdRoundBox(V3(r - 0.186, p.y - 2.67, 0), V3(0.02, 0.055, 1), 0.012)
        band = max(band, p.z - 0.03)
        s = smin(s, band, 0.015)
        return s
    }

    // MARK: Legs

    func trouserLeg(_ p: V3, hip: V3, knee: V3, ankle: V3) -> Float {
        let hem = ankle + V3(0, 0.17, 0)
        let up = norm(knee - hem)
        var d = smin(sdRoundCone(p, hip, knee, 0.168, 0.132), sdRoundCone(p, knee, hem, 0.132, 0.118), 0.04)
        d = max(d, -dot3(p - hem, up))
        let cuff = max(sdCapsule(p, hem + up * 0.012, hem + up * 0.06, 0.112), -dot3(p - hem, up))
        d = smin(d, cuff, 0.004)
        d = max(d, -sdCapsule(p, hem - up * 0.1, hem + up * 0.10, 0.088))
        return d
    }

    func trousers(_ p: V3) -> Float {
        let legs = smin(trouserLeg(p, hip: pose.hipL, knee: pose.kneeL, ankle: pose.ankleL),
                        trouserLeg(p, hip: pose.hipR, knee: pose.kneeR, ankle: pose.ankleR), 0.05)
        var d = smin(legs, sdEllipsoid(p, V3(0, 1.58, -0.01), V3(0.36, 0.21, 0.24)), 0.09)
        d = smax(d, p.y - 1.70, 0.01)
        return d
    }

    func sock(_ p: V3, ankle: V3) -> Float {
        sdCapsule(p, ankle + V3(0, -0.03, 0), ankle + V3(0, 0.22, 0), 0.063)
    }

    // MARK: Sneakers (foot-local: origin on the ground under the ankle, +z toward the toe)

    func footFrame(left: Bool) -> Frame {
        let a = left ? pose.ankleL : pose.ankleR
        return Frame(origin: V3(a.x, 0, a.z), basis: rotY(left ? pose.footYawL : pose.footYawR))
    }

    static func toeSpring(_ q0: V3) -> V3 {
        var q = q0
        let t = sstep(0.12, 0.34, q.z)
        q.y -= 0.03 * t * t
        return q
    }
    static func soleOutline(_ q: V3) -> Float {
        sdRoundCone(V3(q.x, 0, q.z), V3(0, 0, -0.05), V3(0, 0, 0.235), 0.074, 0.09)
    }
    static func shoeSole(_ q0: V3) -> Float {
        let q = toeSpring(q0)
        return smax(soleOutline(q), abs(q.y - 0.033) - 0.033, 0.018)
    }
    static func shoeStripe(_ q0: V3) -> Float {
        let q = toeSpring(q0)
        return smax(soleOutline(q) - 0.004, abs(q.y - 0.057) - 0.0085, 0.005)
    }
    static func shoeUpper(_ q0: V3) -> Float {
        let q = toeSpring(q0)
        var u = smin(sdEllipsoid(q, V3(0, 0.085, 0.165), V3(0.08, 0.06, 0.155)),
                     sdEllipsoid(q, V3(0, 0.115, -0.012), V3(0.075, 0.105, 0.095)), 0.07)
        u = smin(u, sdEllipsoid(q, V3(0, 0.135, 0.075), V3(0.05, 0.042, 0.085)), 0.03)
        u = smax(u, 0.05 - q.y, 0.01)
        u = ssub(u, sdCapsule(q, V3(0, 0.175, -0.012), V3(0, 0.45, -0.03), 0.058), 0.012)
        return u
    }
    static func shoeTab(_ q0: V3) -> Float {
        let q = toeSpring(q0)
        let l = rotX(0.28).transpose * (q - V3(0, 0.155, -0.102))
        return sdRoundBox(l, V3(0.027, 0.05, 0.014), 0.012)
    }
    static func shoeLaces(_ q0: V3) -> Float {
        let q = toeSpring(q0)
        var d: Float = 1e9
        for (i, z) in [Float(0.035), 0.075, 0.115].enumerated() {
            let y: Float = 0.178 - Float(i) * 0.012 - 0.0
            d = min(d, sdCapsule(q, V3(-0.034, y - 0.006, z), V3(0.034, y + 0.004, z + 0.006), 0.0085))
        }
        return d
    }

    // MARK: Backpack (pack-local frame)

    var packFrame: Frame { Frame(origin: V3(0, 2.04, -0.42), basis: rotX(-0.06)) }

    func packShell(_ q: V3) -> Float {
        let main = sdRoundBox(q, V3(0.29, 0.36, 0.125), 0.11)
        let pocket = sdRoundBox(q - V3(0, -0.12, -0.125), V3(0.215, 0.15, 0.05), 0.05)
        return smin(main, pocket, 0.025)
    }
    func packBody(_ p: V3) -> Float {
        let q = packFrame.local(p)
        return smax(packShell(q), -0.27 - q.y, 0.004)
    }
    func packBase(_ p: V3) -> Float {
        let q = packFrame.local(p)
        return smax(packShell(q) - 0.004, q.y + 0.27, 0.004)
    }
    func packHandle(_ p: V3) -> Float {
        let q = packFrame.local(p) - V3(0, 0.36, 0.0)
        let t = sdTorus(V3(q.x, q.z, q.y), 0.062, 0.015)
        return max(t, -q.y + 0.005)
    }

    // MARK: Arms and hands

    func hand(_ pw: V3, _ h: HandParams) -> Float {
        var p = h.frame.local(pw) / h.scale
        p.x *= h.thumbSign
        // palm with soft thenar pad, wrist blend
        var d = sdRoundBox(p - V3(0, 0.085, 0), V3(0.071, 0.074, 0.029), 0.028)
        d = smin(d, sdEllipsoid(p, V3(0.04, 0.05, 0.014), V3(0.042, 0.055, 0.032)), 0.02)
        d = smin(d, sdRoundCone(p, V3(0, -0.07, 0), V3(0, 0.03, 0), 0.047, 0.054), 0.03)
        // four fingers: index (+x, thumb side) to pinky
        let xs: [Float] = [0.051, 0.017, -0.017, -0.051]
        let lens: [[Float]] = [[0.060, 0.041, 0.034], [0.066, 0.045, 0.036], [0.062, 0.043, 0.034], [0.049, 0.034, 0.029]]
        let rads: [[Float]] = [[0.0195, 0.018, 0.0168, 0.0155], [0.02, 0.0185, 0.017, 0.0158], [0.0192, 0.0178, 0.0165, 0.0152], [0.0172, 0.016, 0.015, 0.014]]
        var fingers: Float = 1e9
        for f in 0..<4 {
            let base = V3(xs[f], f == 3 ? 0.145 : 0.152, 0.0)
            let s = V3(sin(h.spread[f]), cos(h.spread[f]), 0)
            var pos = base
            var theta: Float = 0
            var seg: Float = 1e9
            for j in 0..<3 {
                theta += h.curl[j] * h.curlScale[f]
                let dir = s * cos(theta) + V3(0, 0, 1) * sin(theta)
                let nxt = pos + dir * lens[f][j]
                seg = min(seg, sdRoundCone(p, pos, nxt, rads[f][j], rads[f][j + 1]))
                pos = nxt
            }
            fingers = min(fingers, seg)
        }
        d = smin(d, fingers, 0.012)
        // thumb
        let tc = h.thumbClose
        let t0 = V3(0.055, 0.035, 0.018)
        let d1 = norm(mix3(V3(0.75, 0.55, 0.30), V3(0.35, 0.55, 0.75), tc))
        let t1 = t0 + d1 * 0.055
        let d2 = norm(mix3(V3(0.45, 0.85, 0.25), V3(-0.55, 0.45, 0.70), tc))
        let t2 = t1 + d2 * 0.045
        let d3 = norm(mix3(V3(0.30, 0.95, 0.15), V3(-0.85, 0.25, 0.45), tc))
        let t3 = t2 + d3 * 0.034
        let thumb = min(sdRoundCone(p, t0, t1, 0.026, 0.022), min(sdRoundCone(p, t1, t2, 0.022, 0.0195), sdRoundCone(p, t2, t3, 0.0195, 0.017)))
        d = smin(d, thumb, 0.018)
        return d * h.scale
    }

    func armSkin(_ p: V3, left: Bool) -> Float {
        let sh = left ? pose.shoulderL : pose.shoulderR
        let el = left ? pose.elbowL : pose.elbowR
        let wr = left ? pose.wristL : pose.wristR
        let upper = sdRoundCone(p, sh, el, 0.078, 0.062)
        let fore = sdRoundCone(p, el, wr, 0.063, 0.047)
        let muscle = sdRoundCone(p, el + (wr - el) * 0.05, el + (wr - el) * 0.55, 0.066, 0.058)
        var d = smin(upper, fore, 0.035)
        d = smin(d, muscle, 0.04)
        d = smin(d, hand(p, left ? handL : handR), 0.03)
        return d
    }

    // MARK: Straps

    func strapPath(side s: Float) -> [V3] {
        let ctrl: [V3] = [
            V3(s * 0.13, 2.36, -0.31),
            V3(s * 0.20, 2.60, -0.18),
            V3(s * 0.235, 2.68, -0.02),
            V3(s * 0.24, 2.54, 0.20),
            V3(s * 0.245, 2.32, 0.27),
            V3(s * 0.25, 2.12, 0.27),
            V3(s * 0.27, 1.96, 0.24),
            V3(s * 0.35, 1.85, 0.13),
            V3(s * 0.40, 1.79, -0.06),
            V3(s * 0.32, 1.76, -0.30),
        ]
        let dense = catmullRom(ctrl, samples: 46)
        let shirt: SDF = { self.overshirt($0) }
        return dense.map { snapToSurface(shirt, $0, offset: 0.016) }
    }

    /// Flat strap swept along a path: nearest segment gives a continuous rounded-rectangle section.
    static func strapSDF(_ p: V3, path: [V3], normals: [V3], halfWidth: Float, halfThick: Float) -> Float {
        var best: Float = 1e9
        var bi = 0
        var bh: Float = 0
        for i in 0..<(path.count - 1) {
            let a = path[i], ba = path[i + 1] - a, pa = p - a
            let h = clampf(dot3(pa, ba) / max(dot3(ba, ba), 1e-9), 0, 1)
            let d2 = simd_length_squared(pa - ba * h)
            if d2 < best { best = d2; bi = i; bh = h }
        }
        let a = path[bi], b = path[bi + 1]
        let t = norm(b - a)
        let c = a + (b - a) * bh
        var n = mix3(normals[bi], normals[bi + 1], bh)
        n = norm(n - t * dot3(n, t))
        let w = cross3(t, n)
        let q = p - c
        let r: Float = 0.0075
        let lx = abs(dot3(q, w)) - halfWidth + r
        let ly = abs(dot3(q, n)) - halfThick + r
        var d = simd_length(V2(max(lx, 0), max(ly, 0))) + min(max(lx, ly), 0) - r
        if bi == 0 && bh <= 0 { d = max(d, -dot3(p - path[0], t)) }
        if bi == path.count - 2 && bh >= 1 { d = max(d, dot3(p - path[path.count - 1], t)) }
        return d
    }
}

/// Signed distance to a 2D triangle (iq).
func sdTriangle2D(_ p: V2, _ p0: V2, _ p1: V2, _ p2: V2) -> Float {
    let e0 = p1 - p0, e1 = p2 - p1, e2 = p0 - p2
    let v0 = p - p0, v1 = p - p1, v2 = p - p2
    let pq0 = v0 - e0 * clampf(simd_dot(v0, e0) / simd_dot(e0, e0), 0, 1)
    let pq1 = v1 - e1 * clampf(simd_dot(v1, e1) / simd_dot(e1, e1), 0, 1)
    let pq2 = v2 - e2 * clampf(simd_dot(v2, e2) / simd_dot(e2, e2), 0, 1)
    let s = sgn(e0.x * e2.y - e0.y * e2.x)
    let d0 = V2(simd_dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x))
    let d1 = V2(simd_dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))
    let d2 = V2(simd_dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
    let d = simd_min(simd_min(d0, d1), d2)
    return -sqrt(d.x) * sgn(d.y)
}
