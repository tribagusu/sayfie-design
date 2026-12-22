// Face.swift - the facial rig: shared face landmarks, per-vertex deformers (morph targets) and the named control interface.
//
// RIG TYPE (honest description):
//   * Facial skin, brows and lashes are real MESH DEFORMATION: SCNMorpher blendshapes (additive) whose target
//     vertex positions are produced by analytic deformers (eyelid closing on a sphere around the eyeball, jaw rotation
//     about a hinge with falloff weights, smile corner / cheek lift, lip seal, brow lift).
//   * Eyeballs, teeth and tongue are separate parts driven by TRANSFORMS (gaze rotation, jaw pivot rotation).
//   * No skeleton, no skin weights painted by an artist, no phoneme / viseme set, no lip-sync, no body rig.
import AppKit
import SceneKit
import simd

/// Landmarks shared by the SDF sculpt, the surface paint shader and the deformers, so everything agrees.
enum Lm {
    // eye (viewer-right eye at +x; the left one mirrors)
    static let eyeX: Float = 0.108, eyeY: Float = -0.006
    static let almA: Float = 0.049, almB: Float = 0.0265, tilt: Float = 0.085
    static let eyeBall = V3(0.108, -0.004, 0.188)
    // mouth
    static let mouthHalfW: Float = 0.080
    static let mouthHH: Float = 0.0072            // slot half height in the rest mesh
    @inline(__always) static func mouthY(_ x: Float) -> Float { -0.178 + 2.3 * x * x }
    static let jawHinge = V3(0, -0.040, -0.030)
    static let jawMaxAngle: Float = 0.215          // radians at jaw_open = 1

    /// eye-local frame (u along the lid, v up), for the viewer-right eye (pass abs(x))
    @inline(__always) static func eyeLocal(_ ax: Float, _ y: Float) -> (u: Float, v: Float) {
        let dx = ax - eyeX, dy = y - eyeY
        let c = cos(tilt), s = sin(tilt)
        return (dx * c + dy * s, -dx * s + dy * c)
    }
    @inline(__always) static func eyeHalfHeight(_ u: Float) -> Float {
        let t = u / (almA * 1.02)
        return almB * sqrt(max(0, 1 - t * t))
    }
}

// MARK: - deformers (rest position in, deformed position out). All mirror in x.
enum Deform {
    static let names = ["blink_L", "blink_R", "smile", "jaw_open", "lip_seal", "brow_raise"]

    @inline(__always) static func fall(_ t: Float, _ w: Float) -> Float { t <= 0 ? 1 : 1 - sstep(0, w, t) }

    /// close (or raise) the lids of the eye on `side` (+1 = viewer-right, x>0). upper/lower in units of half-opening.
    static func lids(_ p: V3, side: Float, upper: Float, lower: Float) -> V3 {
        if p.x * side <= 0 || p.z < 0.17 { return p }
        let ax = abs(p.x)
        let (u, v) = Lm.eyeLocal(ax, p.y)
        if abs(u) > Lm.almA + 0.03 || abs(v) > 0.09 { return p }
        let H = Lm.eyeHalfHeight(u)
        if H <= 0 { return p }
        var dv: Float = 0
        if v > 0 { dv = -upper * H * fall(v - H, 0.042) }
        else { dv = lower * H * fall(-v - H, 0.030) }
        // move in the tilted lid frame, then slide back onto the same radius around the eyeball centre
        let c = cos(Lm.tilt), s = sin(Lm.tilt)
        var q = p
        q.x += side * (-s * dv)
        q.y += c * dv
        let ec = V3(Lm.eyeBall.x * side, Lm.eyeBall.y, Lm.eyeBall.z)
        let r = len(p - ec)
        let dx = q.x - ec.x, dy = q.y - ec.y
        let zz = sqrt(max(r * r - dx * dx - dy * dy, 0.09 * r * r))
        q.z = ec.z + (p.z >= ec.z ? zz : -zz)
        return q
    }

    static func smile(_ p0: V3) -> V3 {
        if p0.z < 0.08 { return p0 }
        let sg: Float = p0.x < 0 ? -1 : 1
        let ax = abs(p0.x), y = p0.y
        var d = V3(0, 0, 0)
        func g(_ cx: Float, _ cy: Float, _ sx: Float, _ sy: Float) -> Float {
            let a = (ax - cx) / sx, b = (y - cy) / sy
            return exp(-(a * a + b * b) * 0.5)
        }
        let cy = Lm.mouthY(0.080)
        d += V3(0.011, 0.022, 0.006) * g(0.080, cy, 0.040, 0.040)             // mouth corner out and up
        d += V3(0.0, 0.0045, 0.0) * g(0.045, Lm.mouthY(0.045), 0.050, 0.030) // lift along the lip line
        d += V3(0.007, 0.013, 0.008) * g(0.125, -0.098, 0.055, 0.045)         // cheek lift
        d += V3(0.0, 0.0, 0.004) * g(0.0, -0.17, 0.05, 0.04)
        var out = V3(p0.x + sg * d.x, p0.y + d.y, p0.z + d.z)
        // smile squint: lower lids rise a little
        for side: Float in [1, -1] { out = lids(out, side: side, upper: 0.0, lower: 0.30) }
        return out
    }

    /// slot weights: 1 on the lower lip / chin side, 0 on the upper lip, smooth in between
    static func jawWeight(_ p: V3) -> Float {
        let ax = abs(p.x), y = p.y
        let ym = Lm.mouthY(min(ax, Lm.mouthHalfW))
        let wy = sstep(ym + 0.0025, ym - 0.0075, y)
        let wxs = 1 - sstep(0.070, 0.104, ax)
        let slot = wy * wxs
        let jawY = sstep(ym - 0.012, ym - 0.060, y)
        let jawX = 1 - sstep(0.12, 0.25, ax)
        let neck = 1 - sstep(-0.30, -0.44, y)
        let back = sstep(-0.06, 0.07, p.z)
        let jaw = jawY * jawX * neck
        return max(slot, jaw) * back
    }

    static func jawOpen(_ p: V3) -> V3 {
        let w = jawWeight(p)
        var q = p
        if w > 0 {
            let a = Lm.jawMaxAngle * w
            q = Lm.jawHinge + rotX(a) * (p - Lm.jawHinge)
        }
        // speech "ah": corners draw in a little and the lower lip comes forward a touch
        let sg: Float = p.x < 0 ? -1 : 1
        let ax = abs(p.x)
        let gc = exp(-(pow(ax - 0.080, 2) / (2 * 0.030 * 0.030) + pow(p.y - Lm.mouthY(0.080), 2) / (2 * 0.035 * 0.035)))
        q.x -= sg * 0.008 * gc
        q.y += 0.002 * gc
        // upper lip lifts a hair
        let gu = exp(-(pow(ax, 2) / (2 * 0.05 * 0.05) + pow(p.y - (Lm.mouthY(0) + 0.012), 2) / (2 * 0.018 * 0.018)))
        q.y += 0.0035 * gu * (p.z > 0.1 ? 1 : 0)
        return q
    }

    /// the slot is carved open in the rest mesh (so it can open); lip_seal brings the lips together for the neutral pose
    static func lipSeal(_ p: V3) -> V3 {
        if p.z < 0.08 { return p }
        let ax = abs(p.x)
        if ax > Lm.mouthHalfW + 0.04 { return p }
        let ym = Lm.mouthY(min(ax, Lm.mouthHalfW))
        let t = ax / Lm.mouthHalfW
        let hh = Lm.mouthHH * (t >= 1 ? 0 : sqrt(1 - t * t))
        let dy = p.y - ym
        if abs(dy) > 0.06 || hh <= 0 { return p }
        let seal: Float = 0.80
        var q = p
        if dy > 0 { q.y -= seal * hh * fall(dy - hh, 0.028) } else { q.y += seal * hh * fall(-dy - hh, 0.028) }
        return q
    }

    static func browRaise(_ p: V3) -> V3 {
        if p.z < 0.08 || p.y < 0.05 { return p }
        let ax = abs(p.x)
        let a = (ax - 0.120) / 0.070, b = (p.y - 0.115) / 0.045
        let g = exp(-(a * a + b * b) * 0.5)
        return V3(p.x, p.y + 0.011 * g, p.z + 0.002 * g)
    }

    static func apply(_ name: String, _ p: V3) -> V3 {
        switch name {
        case "blink_R": return lids(p, side: 1, upper: 1.15, lower: 0.85)
        case "blink_L": return lids(p, side: -1, upper: 1.15, lower: 0.85)
        case "smile": return smile(p)
        case "jaw_open": return jawOpen(p)
        case "lip_seal": return lipSeal(p)
        case "brow_raise": return browRaise(p)
        default: return p
        }
    }
}

// MARK: - named control interface
struct ControlSpec { let name: String; let lo: Float; let hi: Float; let neutral: Float; let kind: String; let doc: String }

final class FaceRig {
    static let controls: [ControlSpec] = [
        ControlSpec(name: "blink_L", lo: 0, hi: 1, neutral: 0, kind: "morph", doc: "viewer-left eyelids close (0 open, 1 closed)"),
        ControlSpec(name: "blink_R", lo: 0, hi: 1, neutral: 0, kind: "morph", doc: "viewer-right eyelids close (0 open, 1 closed)"),
        ControlSpec(name: "smile", lo: 0, hi: 1, neutral: 0, kind: "morph", doc: "mouth corners out and up, cheeks lift, lower lids rise a little"),
        ControlSpec(name: "jaw_open", lo: 0, hi: 1, neutral: 0, kind: "morph+transform", doc: "jaw rotates about a hinge up to 12.3 degrees; lips part; lower teeth and tongue follow; lip_seal fades out automatically"),
        ControlSpec(name: "brow_raise", lo: 0, hi: 1, neutral: 0, kind: "morph", doc: "brows and forehead skin lift"),
        ControlSpec(name: "look_x", lo: -1, hi: 1, neutral: 0, kind: "transform", doc: "eyes turn toward viewer-left (-1) or viewer-right (+1), up to 0.35 rad"),
        ControlSpec(name: "look_y", lo: -1, hi: 1, neutral: 0, kind: "transform", doc: "eyes turn down (-1) or up (+1), up to 0.22 rad"),
    ]

    let head: SCNNode
    var values: [String: Float] = [:]
    init(head: SCNNode) {
        self.head = head
        for c in FaceRig.controls { values[c.name] = c.neutral }
        apply()
    }

    func set(_ v: [String: Float]) { for (k, x) in v { values[k] = x }; apply() }
    func reset() { for c in FaceRig.controls { values[c.name] = c.neutral }; apply() }

    /// write all current control values into the scene (morph weights and part transforms)
    func apply() {
        func val(_ n: String) -> Float { values[n] ?? 0 }
        var w: [String: Float] = [
            "blink_L": val("blink_L"), "blink_R": val("blink_R"), "smile": val("smile"),
            "jaw_open": val("jaw_open"), "brow_raise": val("brow_raise"),
            // the carved mouth slot is sealed in the neutral pose and lets go as the jaw opens
            "lip_seal": 1 - min(1, val("jaw_open") * 5),
        ]
        for (k, x) in w { w[k] = max(0, min(1, x)) }
        head.enumerateHierarchy { n, _ in
            if let m = n.morpher {
                for (i, t) in m.targets.enumerated() {
                    if let nm = t.name, let x = w[nm] { m.setWeight(CGFloat(x), forTargetAt: i) }
                }
            }
        }
        if let jp = head.childNode(withName: "rig_jaw_pivot", recursively: false) {
            jp.simdPosition = Lm.jawHinge
            jp.simdOrientation = simd_quatf(angle: Lm.jawMaxAngle * max(0, min(1, val("jaw_open"))), axis: V3(1, 0, 0))
        }
        for name in ["eye_R_viewer", "eye_L_viewer"] {
            if let e = head.childNode(withName: name, recursively: false) {
                let yaw = max(-1, min(1, val("look_x"))) * 0.35
                let pitch = -max(-1, min(1, val("look_y"))) * 0.22
                e.eulerAngles = SCNVector3(CGFloat(pitch), CGFloat(yaw), 0)
            }
        }
    }

    /// Install morph targets on a mesh node; rest positions are `mesh.positions`.
    static func installMorphs(on node: SCNNode, mesh: Mesh, elements: [[UInt32]], targets: [String], uvs: [V2]? = nil) {
        let restFace = faceNormals(mesh.positions, mesh.indices)
        var geoms: [SCNGeometry] = []
        for t in targets {
            var pos = mesh.positions
            var moved = 0
            for i in 0..<pos.count {
                let q = Deform.apply(t, pos[i])
                if simd_length(q - pos[i]) > 1e-6 { moved += 1 }
                pos[i] = q
            }
            let fn = faceNormals(pos, mesh.indices)
            // SCNMorpher .additive treats each target as OFFSETS from the base: store position and normal deltas
            var nor = mesh.normals
            for i in 0..<nor.count { nor[i] = fn[i] - restFace[i]; pos[i] = pos[i] - mesh.positions[i] }
            var m2 = Mesh(positions: pos, normals: nor, uvs: uvs ?? [], indices: mesh.indices)
            m2.uvs = uvs ?? []
            let g = makeGeometry(m2, elements: elements)
            g.name = t
            geoms.append(g)
            print(String(format: "    morph target %-10@ on %-12@ moves %6d / %6d vertices", t as NSString, (node.name ?? "?") as NSString, moved, pos.count))
        }
        let morpher = SCNMorpher()
        morpher.targets = geoms
        morpher.calculationMode = .additive
        node.morpher = morpher
    }
}

/// smooth per-vertex normals from the triangles (area weighted)
func faceNormals(_ pos: [V3], _ idx: [UInt32]) -> [V3] {
    var acc = [V3](repeating: V3(0, 0, 0), count: pos.count)
    var i = 0
    while i + 2 < idx.count {
        let a = Int(idx[i]), b = Int(idx[i + 1]), c = Int(idx[i + 2])
        let n = cross3(pos[b] - pos[a], pos[c] - pos[a])
        acc[a] += n; acc[b] += n; acc[c] += n
        i += 3
    }
    return acc.map { len($0) > 1e-12 ? norm($0) : V3(0, 1, 0) }
}

/// SceneKit geometry with several elements (one per material) from compact buffers.
func makeGeometry(_ m: Mesh, elements: [[UInt32]]) -> SCNGeometry {
    var pos = [Float](); pos.reserveCapacity(m.positions.count * 3)
    for p in m.positions { pos.append(p.x); pos.append(p.y); pos.append(p.z) }
    var nor = [Float](); nor.reserveCapacity(m.normals.count * 3)
    for n in m.normals { nor.append(n.x); nor.append(n.y); nor.append(n.z) }
    var sources = [
        SCNGeometrySource(data: pos.withUnsafeBufferPointer { Data(buffer: $0) }, semantic: .vertex, vectorCount: m.positions.count,
                          usesFloatComponents: true, componentsPerVector: 3, bytesPerComponent: 4, dataOffset: 0, dataStride: 12),
        SCNGeometrySource(data: nor.withUnsafeBufferPointer { Data(buffer: $0) }, semantic: .normal, vectorCount: m.normals.count,
                          usesFloatComponents: true, componentsPerVector: 3, bytesPerComponent: 4, dataOffset: 0, dataStride: 12)]
    if m.uvs.count == m.positions.count {
        var uv = [Float](); uv.reserveCapacity(m.uvs.count * 2)
        for t in m.uvs { uv.append(t.x); uv.append(t.y) }
        sources.append(SCNGeometrySource(data: uv.withUnsafeBufferPointer { Data(buffer: $0) }, semantic: .texcoord, vectorCount: m.uvs.count,
                                         usesFloatComponents: true, componentsPerVector: 2, bytesPerComponent: 4, dataOffset: 0, dataStride: 8))
    }
    let els = elements.map { idx in
        SCNGeometryElement(data: idx.withUnsafeBufferPointer { Data(buffer: $0) }, primitiveType: .triangles,
                           primitiveCount: idx.count / 3, bytesPerIndex: 4)
    }
    return SCNGeometry(sources: sources, elements: els)
}
