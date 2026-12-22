// Rafie.swift - assembles Rafie's scene graph: meshes every implicit part, assigns materials,
// and exposes named nodes for posing the head and face.
//
// Node map (all names are stable and meant for future expression / pose work):
//   Rafie
//   |- body                 baked hero-pose meshes (clothes, arms, hands, shoes, backpack)
//   |- head_pivot           rotate for head turn / tilt (pivot at the base of the neck)
//      |- head
//         |- head_skin, hair
//         |- eye_L, eye_R   rotate for gaze (children: sclera, iris)
//         |- lid_upper_L/R  rotate about x: positive closes
//         |- lid_lower_L/R  rotate about x: positive opens (lowers)
//         |- brow_L, brow_R placed on the forehead, raise / tilt
//         |- mouth          children: mouth_smile, mouth_think, mouth_oh (toggle isHidden)
import Foundation
import SceneKit
import simd

final class RafieBuilder {
    let M: Materials
    let quality: Float     // 1 = final resolution, >1 = coarser draft
    let headModel: HeadModel
    let body: BodyModel
    var stats: [[String: Any]] = []
    var boundsWarnings: [String] = []

    // head placement inside head_pivot, and uniform head scale (keeps the adult proportion)
    static let headOffset = V3(0, 0.70, 0.05)
    static let headScale: Float = 0.93
    // face anchor points (head-local x, y) for the brows
    static let browAnchor = V2(0.178, 0.134)
    // sneaker scale (chunky stylized shoes)
    static let shoeScale: Float = 1.2

    init(materials: Materials, quality: Float) {
        self.M = materials
        self.quality = quality
        self.headModel = HeadModel()
        self.body = BodyModel()
    }

    // MARK: helpers

    func node(_ name: String, _ mesh: Mesh, _ mat: SCNMaterial) -> SCNNode {
        let g = Mesher.geometry(mesh)
        g.name = name + "_geometry"
        g.materials = [mat]
        let n = SCNNode(geometry: g)
        n.name = name
        stats.append(["node": name, "vertices": mesh.positions.count, "triangles": mesh.triangleCount, "material": mat.name ?? ""])
        return n
    }

    func sdfNode(_ name: String, _ mat: SCNMaterial, lo: V3, hi: V3, h: Float, _ f: SDF) -> SCNNode {
        let cell = h * quality
        let m = Mesher.polygonize(f, lo: lo, hi: hi, h: cell, label: name)
        checkBounds(name, f, lo: lo, hi: hi, h: cell)
        return node(name, m, mat)
    }

    /// Warn if a shape touches its meshing box (it would be clipped open).
    func checkBounds(_ name: String, _ f: SDF, lo: V3, hi: V3, h: Float) {
        let steps = 24
        var touching = false
        for a in 0...steps {
            for b in 0...steps {
                let u = Float(a) / Float(steps), v = Float(b) / Float(steps)
                let pts = [
                    V3(lo.x, mixf(lo.y, hi.y, u), mixf(lo.z, hi.z, v)), V3(hi.x, mixf(lo.y, hi.y, u), mixf(lo.z, hi.z, v)),
                    V3(mixf(lo.x, hi.x, u), lo.y, mixf(lo.z, hi.z, v)), V3(mixf(lo.x, hi.x, u), hi.y, mixf(lo.z, hi.z, v)),
                    V3(mixf(lo.x, hi.x, u), mixf(lo.y, hi.y, v), lo.z), V3(mixf(lo.x, hi.x, u), mixf(lo.y, hi.y, v), hi.z),
                ]
                for p in pts where f(p) < 0 { touching = true }
            }
        }
        if touching {
            boundsWarnings.append(name)
            print("  WARNING: \(name) touches its meshing bounds")
        }
    }

    static func aabb(_ pts: [V3], pad: Float) -> (V3, V3) {
        var lo = V3(repeating: 1e9), hi = V3(repeating: -1e9)
        for p in pts { lo = simd_min(lo, p); hi = simd_max(hi, p) }
        return (lo - V3(repeating: pad), hi + V3(repeating: pad))
    }

    // MARK: build

    func build() -> SCNNode {
        let root = SCNNode()
        root.name = "Rafie"
        root.addChildNode(buildBody())
        let pivot = SCNNode()
        pivot.name = "head_pivot"
        pivot.simdPosition = body.pose.neckBase
        let head = buildHead()
        head.simdPosition = RafieBuilder.headOffset
        head.simdScale = V3(repeating: RafieBuilder.headScale)
        pivot.addChildNode(head)
        root.addChildNode(pivot)
        root.addChildNode(contactShadow())
        return root
    }

    /// Soft ambient-occlusion style contact shadow under the feet (grounds the character).
    func contactShadow() -> SCNNode {
        let plane = SCNPlane(width: 1.7, height: 1.25)
        plane.name = "contact_shadow_geometry"
        plane.materials = [M.contactShadow]
        let n = SCNNode(geometry: plane)
        n.name = "contact_shadow"
        n.eulerAngles = SCNVector3(-Float.pi / 2, 0, 0)
        n.simdPosition = V3(-0.07, 0.004, 0.06)
        n.castsShadow = false
        n.renderingOrder = 10
        return n
    }

    // MARK: head

    func buildHead() -> SCNNode {
        let head = SCNNode()
        head.name = "head"
        let hm = headModel
        print("Head")
        head.addChildNode(sdfNode("head_skin", M.skin, lo: V3(-0.58, -1.2, -0.56), hi: V3(0.58, 0.58, 0.64), h: 0.0052) { hm.full($0) })
        let grooves = HeadModel.snappedGrooves()
        head.addChildNode(sdfNode("hair", M.hair, lo: V3(-0.56, -0.36, -0.6), hi: V3(0.56, 0.86, 0.56), h: 0.0048) { HeadModel.hair($0, grooves: grooves) })

        // eyes
        for (suffix, c) in [("L", hm.eyeCenterL), ("R", hm.eyeCenterR)] {
            let eye = SCNNode()
            eye.name = "eye_" + suffix
            eye.simdPosition = c
            eye.addChildNode(node("sclera_" + suffix, EyeParts.sclera(), M.sclera))
            eye.addChildNode(node("iris_" + suffix, EyeParts.iris(), M.iris))
            head.addChildNode(eye)

            let lo = V3(repeating: -0.118), hi = V3(repeating: 0.118)
            let upper = SCNNode(); upper.name = "lid_upper_" + suffix; upper.simdPosition = c
            upper.addChildNode(sdfNode("lid_upper_skin_" + suffix, M.skin, lo: lo, hi: hi, h: 0.0016) { HeadModel.upperLid($0) })
            upper.addChildNode(sdfNode("lash_upper_" + suffix, M.lash, lo: lo, hi: hi, h: 0.0016) { HeadModel.upperLash($0) })
            head.addChildNode(upper)
            let lower = SCNNode(); lower.name = "lid_lower_" + suffix; lower.simdPosition = c
            lower.addChildNode(sdfNode("lid_lower_skin_" + suffix, M.skin, lo: lo, hi: hi, h: 0.0016) { HeadModel.lowerLid($0) })
            head.addChildNode(lower)
        }

        // brows (geometry in brow-local space; placed on the forehead by Expressions)
        for (suffix, mirrored) in [("L", false), ("R", true)] {
            let b = sdfNode("brow_" + suffix, M.brow, lo: V3(-0.13, -0.06, -0.06), hi: V3(0.13, 0.06, 0.06), h: 0.0022) {
                HeadModel.brow($0, mirrored: mirrored)
            }
            head.addChildNode(b)
        }

        // mouth shapes
        let mouth = SCNNode(); mouth.name = "mouth"
        let surf: SDF = { hm.full($0) }
        let smile = SCNNode(); smile.name = "mouth_smile"
        smile.addChildNode(node("smile_interior", Decals.smileInterior(surf), M.mouth))
        smile.addChildNode(node("smile_teeth", Decals.smileTeeth(surf), M.teeth))
        smile.addChildNode(node("smile_tongue", Decals.smileTongue(surf), M.tongue))
        let think = SCNNode(); think.name = "mouth_think"
        think.addChildNode(node("think_line", Decals.thinkLine(surf), M.mouth))
        let oh = SCNNode(); oh.name = "mouth_oh"
        oh.addChildNode(node("oh_interior", Decals.ohInterior(surf), M.mouth))
        oh.addChildNode(node("oh_tongue", Decals.ohTongue(surf), M.tongue))
        mouth.addChildNode(smile); mouth.addChildNode(think); mouth.addChildNode(oh)
        head.addChildNode(mouth)
        return head
    }

    // MARK: body

    func buildBody() -> SCNNode {
        let b = body
        let pose = b.pose
        let bodyNode = SCNNode()
        bodyNode.name = "body"
        print("Body")
        bodyNode.addChildNode(sdfNode("tee", M.tee, lo: V3(-0.62, 1.40, -0.40), hi: V3(0.62, 2.74, 0.36), h: 0.008) { b.tee($0) })
        bodyNode.addChildNode(sdfNode("overshirt", M.cobalt, lo: V3(-0.86, 1.33, -0.42), hi: V3(0.84, 2.80, 0.40), h: 0.0062) { b.overshirt($0) })
        bodyNode.addChildNode(sdfNode("trousers", M.trousers, lo: V3(-0.58, 0.20, -0.32), hi: V3(0.50, 1.76, 0.36), h: 0.0075) { b.trousers($0) })
        bodyNode.addChildNode(sdfNode("sock_L", M.sole, lo: V3(0.06, 0.04, -0.11), hi: V3(0.26, 0.48, 0.09), h: 0.006) { b.sock($0, ankle: pose.ankleL) })
        bodyNode.addChildNode(sdfNode("sock_R", M.sole, lo: V3(-0.41, 0.04, -0.07), hi: V3(-0.21, 0.48, 0.13), h: 0.006) { b.sock($0, ankle: pose.ankleR) })

        // arms (skin) including hands
        for (suffix, left) in [("L", true), ("R", false)] {
            let hp = left ? b.handL : b.handR
            let tip = hp.frame.world(V3(0, 0.34, 0) * hp.scale)
            let (lo, hi) = RafieBuilder.aabb([left ? pose.shoulderL : pose.shoulderR, left ? pose.elbowL : pose.elbowR,
                                              left ? pose.wristL : pose.wristR, tip], pad: 0.17)
            bodyNode.addChildNode(sdfNode("arm_" + suffix, M.skin, lo: lo, hi: hi, h: 0.0042) { b.armSkin($0, left: left) })
        }

        // sneakers
        for (suffix, left) in [("L", true), ("R", false)] {
            let fr = b.footFrame(left: left)
            let S = RafieBuilder.shoeScale
            var corners: [V3] = []
            for x in [Float(-0.13), 0.13] { for y in [Float(-0.01), 0.31] { for z in [Float(-0.17), 0.37] { corners.append(fr.world(V3(x, y, z) * S)) } } }
            let (lo, hi) = RafieBuilder.aabb(corners, pad: 0.02)
            let shoe = SCNNode(); shoe.name = "sneaker_" + suffix
            shoe.addChildNode(sdfNode("sneaker_upper_" + suffix, M.sneaker, lo: lo, hi: hi, h: 0.005) { BodyModel.shoeUpper(fr.local($0) / S) * S })
            shoe.addChildNode(sdfNode("sneaker_sole_" + suffix, M.sole, lo: lo, hi: hi, h: 0.005) { BodyModel.shoeSole(fr.local($0) / S) * S })
            shoe.addChildNode(sdfNode("sneaker_stripe_" + suffix, M.saffron, lo: lo, hi: hi, h: 0.0038) { BodyModel.shoeStripe(fr.local($0) / S) * S })
            shoe.addChildNode(sdfNode("sneaker_heeltab_" + suffix, M.saffron, lo: lo, hi: hi, h: 0.0038) { BodyModel.shoeTab(fr.local($0) / S) * S })
            shoe.addChildNode(sdfNode("sneaker_laces_" + suffix, M.sole, lo: lo, hi: hi, h: 0.0032) { BodyModel.shoeLaces(fr.local($0) / S) * S })
            bodyNode.addChildNode(shoe)
        }

        // backpack
        let pack = SCNNode(); pack.name = "backpack"
        let pf = b.packFrame
        var pc: [V3] = []
        for x in [Float(-0.32), 0.32] { for y in [Float(-0.40), 0.47] { for z in [Float(-0.25), 0.16] { pc.append(pf.world(V3(x, y, z))) } } }
        let (plo, phi) = RafieBuilder.aabb(pc, pad: 0.03)
        pack.addChildNode(sdfNode("backpack_body", M.saffron, lo: plo, hi: phi, h: 0.0075) { b.packBody($0) })
        pack.addChildNode(sdfNode("backpack_base", M.trousers, lo: plo, hi: phi, h: 0.0075) { b.packBase($0) })
        pack.addChildNode(sdfNode("backpack_handle", M.trousers, lo: plo, hi: phi, h: 0.005) { b.packHandle($0) })
        // zippers: main arc over the top of the outer side, plus pocket zip
        let shellW: SDF = { b.packShell(pf.local($0)) }
        let arcLocal: [V3] = [V3(-0.29, -0.2, -0.07), V3(-0.29, 0.16, -0.07), V3(-0.2, 0.33, -0.07), V3(0, 0.37, -0.07),
                              V3(0.2, 0.33, -0.07), V3(0.29, 0.16, -0.07), V3(0.29, -0.2, -0.07)]
        let arc = catmullRom(arcLocal.map { pf.world($0) * 1.0 }, samples: 40).map { snapToSurface(shellW, $0, offset: 0.0) }
        let pocketZip = catmullRom([V3(-0.17, 0.03, -0.2), V3(0, 0.035, -0.2), V3(0.17, 0.03, -0.2)].map { pf.world($0) }, samples: 16)
            .map { snapToSurface(shellW, $0, offset: 0.0) }
        pack.addChildNode(sdfNode("backpack_zips", M.trousers, lo: plo, hi: phi, h: 0.0035) { p in
            min(sdChain(p, arc, Array(repeating: 0.0075, count: arc.count)),
                sdChain(p, pocketZip, Array(repeating: 0.0075, count: pocketZip.count)))
        })
        bodyNode.addChildNode(pack)

        // straps over the shoulders, conforming to the overshirt surface
        let shirt: SDF = { b.overshirt($0) }
        for (suffix, s) in [("L", Float(1)), ("R", Float(-1))] {
            let path = b.strapPath(side: s)
            let normals = path.map { norm(gradient(shirt, $0, 0.004)) }
            let (lo, hi) = RafieBuilder.aabb(path, pad: 0.08)
            bodyNode.addChildNode(sdfNode("strap_" + suffix, M.saffron, lo: lo, hi: hi, h: 0.0042) { p in
                BodyModel.strapSDF(p, path: path, normals: normals, halfWidth: 0.047, halfThick: 0.0105)
            })
            // small cream slider buckle on the chest
            let k = 21
            let c = path[k], t = norm(path[k + 1] - path[k - 1])
            var n = normals[k]; n = norm(n - t * dot3(n, t))
            let w = cross3(t, n)
            bodyNode.addChildNode(sdfNode("strap_buckle_" + suffix, M.sole, lo: c - V3(repeating: 0.09), hi: c + V3(repeating: 0.09), h: 0.003) { p in
                let q = p - (c + n * 0.009)
                let l = V3(dot3(q, w), dot3(q, n), dot3(q, t))
                return ssub(sdRoundBox(l, V3(0.058, 0.011, 0.024), 0.008), sdRoundBox(l - V3(0, 0.012, 0), V3(0.046, 0.006, 0.008), 0.003), 0.002)
            })
        }
        return bodyNode
    }
}
