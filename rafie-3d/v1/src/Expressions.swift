// Expressions.swift - drives Rafie's named face nodes (brows, lids, eyes, mouth shapes) and
// head pivot. Each expression is a small set of numbers, so new expressions are cheap to add.
import Foundation
import SceneKit
import simd

struct Expression {
    var name: String
    var browRaiseL: Float, browRaiseR: Float      // head units, + is up
    var browTiltL: Float, browTiltR: Float        // radians, + lifts the outer end
    var upperLidL: Float, upperLidR: Float        // radians about x, + closes
    var lowerLidL: Float, lowerLidR: Float        // radians about x, + opens (lowers)
    var mouth: String                             // child of "mouth" to show
    var gaze: V2?                                 // (yaw, pitch); nil = look at the camera
    var head: V3                                  // (pitch, yaw, roll) of head_pivot

    static let happy = Expression(name: "happy", browRaiseL: 0.012, browRaiseR: 0.022, browTiltL: 0.05, browTiltR: 0.10,
                                  upperLidL: -0.62, upperLidR: -0.60, lowerLidL: 0.30, lowerLidR: 0.28,
                                  mouth: "mouth_smile", gaze: nil, head: V3(0.05, -0.22, -0.06))
    static let thinking = Expression(name: "thinking", browRaiseL: 0.036, browRaiseR: -0.006, browTiltL: -0.06, browTiltR: 0.15,
                                     upperLidL: -0.52, upperLidR: -0.46, lowerLidL: 0.40, lowerLidR: 0.36,
                                     mouth: "mouth_think", gaze: V2(0.34, -0.30), head: V3(-0.04, -0.14, 0.08))
    static let surprised = Expression(name: "surprised", browRaiseL: 0.046, browRaiseR: 0.048, browTiltL: 0.02, browTiltR: 0.03,
                                      upperLidL: -0.95, upperLidR: -0.95, lowerLidL: 0.62, lowerLidR: 0.62,
                                      mouth: "mouth_oh", gaze: nil, head: V3(-0.03, -0.20, 0.0))
    static let all: [Expression] = [.happy, .thinking, .surprised]
}

enum ExpressionRig {
    static func eulerMatrix(_ e: V3) -> simd_float3x3 { rotY(e.y) * rotX(e.x) * rotZ(e.z) }

    static func apply(_ e: Expression, to rafie: SCNNode, head hm: HeadModel, lookAtWorld: V3?) {
        guard let head = rafie.childNode(withName: "head", recursively: true),
              let pivot = rafie.childNode(withName: "head_pivot", recursively: true) else { return }
        pivot.simdOrientation = simd_quatf(eulerMatrix(e.head))

        // brows placed on the forehead surface
        let surf: SDF = { hm.full($0) }
        for (suffix, sx) in [("L", Float(1)), ("R", Float(-1))] {
            guard let brow = head.childNode(withName: "brow_" + suffix, recursively: false) else { continue }
            let raise = suffix == "L" ? e.browRaiseL : e.browRaiseR
            let tilt = suffix == "L" ? e.browTiltL : -e.browTiltR
            let a = RafieBuilder.browAnchor
            guard let (p, n) = rayHit(surf, origin: V3(sx * a.x, a.y + raise, 1.2), dir: V3(0, 0, -1)) else { continue }
            let z = n
            var y = V3(0, 1, 0) - z * dot3(V3(0, 1, 0), z)
            y = norm(y)
            let x = cross3(y, z)
            let basis = simd_float3x3(columns: (x, y, z)) * rotZ(tilt)
            let o = p + n * 0.004
            brow.simdTransform = simd_float4x4(columns: (
                SIMD4<Float>(basis.columns.0, 0), SIMD4<Float>(basis.columns.1, 0),
                SIMD4<Float>(basis.columns.2, 0), SIMD4<Float>(o, 1)))
        }

        // lids
        let lids: [(String, Float)] = [("lid_upper_L", e.upperLidL), ("lid_upper_R", e.upperLidR),
                                       ("lid_lower_L", e.lowerLidL), ("lid_lower_R", e.lowerLidR)]
        for (name, ang) in lids {
            head.childNode(withName: name, recursively: false)?.simdOrientation = simd_quatf(angle: ang, axis: V3(1, 0, 0))
        }

        // gaze
        for (suffix, c) in [("L", hm.eyeCenterL), ("R", hm.eyeCenterR)] {
            guard let eye = head.childNode(withName: "eye_" + suffix, recursively: false) else { continue }
            var yaw: Float = 0, pitch: Float = 0
            if let g = e.gaze {
                yaw = g.x; pitch = g.y
            } else if let t = lookAtWorld {
                let local = head.simdConvertPosition(t, from: nil)
                let d = local - c
                yaw = atan2(d.x, d.z)
                pitch = -atan2(d.y, sqrt(d.x * d.x + d.z * d.z))
                yaw = clampf(yaw, -0.6, 0.6); pitch = clampf(pitch, -0.5, 0.5)
            }
            eye.simdOrientation = simd_quatf(rotY(yaw) * rotX(pitch))
        }

        // mouth
        if let mouth = head.childNode(withName: "mouth", recursively: false) {
            for c in mouth.childNodes { c.isHidden = (c.name != e.mouth) }
        }
    }
}
