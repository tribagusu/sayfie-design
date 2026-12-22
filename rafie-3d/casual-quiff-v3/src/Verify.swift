// Verify.swift - reloads rafie-rig.scn from disk (NOT the in-memory build), drives the named controls by morph target
// name, renders each pose and measures pixel differences. Run: zsh build.sh --stage verify
import AppKit
import SceneKit
import Metal

func meanAbsDiff(_ a: CGImage, _ b: CGImage) -> Double {
    func px(_ i: CGImage) -> [UInt8] {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        var d = [UInt8](repeating: 0, count: i.width * i.height * 4)
        let c = CGContext(data: &d, width: i.width, height: i.height, bitsPerComponent: 8, bytesPerRow: i.width * 4, space: cs,
                          bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        c.draw(i, in: CGRect(x: 0, y: 0, width: i.width, height: i.height))
        return d
    }
    let pa = px(a), pb = px(b)
    var s = 0.0
    for i in stride(from: 0, to: pa.count, by: 4) { for k in 0..<3 { s += Double(abs(Int(pa[i + k]) - Int(pb[i + k]))) } }
    return s / Double(pa.count / 4 * 3)
}

func runVerify(out: URL) {
    var res: [String: Any] = [:]
    let url = out.appendingPathComponent("rafie-casual-quiff-v3.scn")
    guard let scene = try? SCNScene(url: url, options: nil) else { print("FAIL: cannot reload scene"); exit(1) }
    guard let head = scene.rootNode.childNode(withName: "head", recursively: true) else { print("FAIL: no head node"); exit(1) }
    var morphNodes: [String: [String]] = [:]
    head.enumerateHierarchy { n, _ in
        if let m = n.morpher { morphNodes[n.name ?? "?"] = m.targets.map { $0.name ?? "?" } }
    }
    res["reloaded_morph_nodes"] = morphNodes
    let rig = FaceRig(head: head)
    guard let cam = scene.rootNode.childNode(withName: "cam_face", recursively: true) else { print("FAIL: no cam_face"); exit(1) }
    let device = MTLCreateSystemDefaultDevice()!
    let r = SCNRenderer(device: device, options: nil)
    r.scene = scene; r.pointOfView = cam
    func snap() -> CGImage {
        let im = r.snapshot(atTime: 0, with: CGSize(width: 640, height: 760), antialiasingMode: .multisampling4X)
        var rect = CGRect(x: 0, y: 0, width: 640, height: 760)
        return im.cgImage(forProposedRect: &rect, context: nil, hints: nil)!
    }
    rig.reset(); let neutral = snap()
    writePNG(neutral, to: out.appendingPathComponent("render-cache/reload_neutral.png"))
    var diffs: [String: Double] = [:]
    let poses: [(String, [String: Float])] = [("smile", ["smile": 1]), ("blink", ["blink_L": 1, "blink_R": 1]), ("jaw_open", ["jaw_open": 0.85]),
                                              ("brow_raise", ["brow_raise": 1]), ("look_x", ["look_x": 1]), ("neutral_again", [:])]
    for (n, p) in poses {
        rig.reset(); rig.set(p)
        let im = snap()
        writePNG(im, to: out.appendingPathComponent("render-cache/reload_\(n).png"))
        diffs[n] = meanAbsDiff(neutral, im)
    }
    res["mean_abs_pixel_diff_vs_neutral_0_255"] = diffs
    res["pass_all_poses_differ"] = ["smile", "blink", "jaw_open", "brow_raise", "look_x"].allSatisfy { (diffs[$0] ?? 0) > 0.3 }
    res["pass_neutral_again_identical"] = (diffs["neutral_again"] ?? 1) < 0.01
    // ---- hair checks on the RELOADED scene
    if let hair = head.childNode(withName: "hair", recursively: false), let g = hair.geometry {
        let nv = g.sources(for: .vertex).first?.vectorCount ?? 0
        let (bmin, bmax) = hair.boundingBox
        res["hair_node_present_after_reload"] = true
        res["hair_vertex_count"] = nv
        res["hair_material"] = g.firstMaterial?.name ?? "?"
        res["hair_bbox_head_local_xyz_min"] = [bmin.x, bmin.y, bmin.z].map { Double($0) }
        res["hair_bbox_head_local_xyz_max"] = [bmax.x, bmax.y, bmax.z].map { Double($0) }
        res["hair_is_child_of_head_rigid"] = hair.morpher == nil
    } else { res["hair_node_present_after_reload"] = false }
    // ---- wardrobe / glasses audit by node and material name over the WHOLE reloaded scene
    var names: [String] = [], mats: [String] = []
    scene.rootNode.enumerateHierarchy { n, _ in
        names.append(n.name ?? "")
        if let g = n.geometry { names.append(g.name ?? ""); for m in g.materials { mats.append(m.name ?? "") } }
    }
    let banned = ["glass", "lens", "hood", "cord", "pocket_hoodie", "drawstring", "cowl"]
    res["banned_name_hits"] = names.filter { n in banned.contains { n.lowercased().contains($0) } }
    res["banned_material_hits"] = mats.filter { n in banned.contains { n.lowercased().contains($0) } }
    res["has_tshirt_node"] = names.contains("tshirt")
    res["material_names"] = Array(Set(mats)).sorted()
    // ---- face unchanged vs hair-v2 study: both scenes rendered from one camera, hair + glasses hidden, rig neutral
    let parentURL = out.deletingLastPathComponent().appendingPathComponent("rigged-concept-study/hair-v2/rafie-rig-hair-v2.scn")
    if FileManager.default.fileExists(atPath: parentURL.path), let ps = try? SCNScene(url: parentURL, options: nil),
       let pHead = ps.rootNode.childNode(withName: "head", recursively: true) {
        for h in [pHead, head] { for nm in ["hair", "glasses_frame", "glasses_lenses"] { h.childNode(withName: nm, recursively: false)?.isHidden = true } }
        // identical camera in both (added in memory only, never saved)
        for sc in [ps, scene] {
            let c = SCNCamera(); c.fieldOfView = 24; c.zNear = 0.3; c.zFar = 120
            let n = SCNNode(); n.name = "verify_cam"; n.camera = c
            n.simdPosition = V3(0.5, 3.7, 2.6); n.simdLook(at: V3(0, 3.55, 0), up: V3(0, 1, 0), localFront: V3(0, 0, -1))
            sc.rootNode.addChildNode(n)
        }
        let pr = SCNRenderer(device: device, options: nil); pr.scene = ps; pr.pointOfView = ps.rootNode.childNode(withName: "verify_cam", recursively: true)
        r.pointOfView = scene.rootNode.childNode(withName: "verify_cam", recursively: true)
        let sz = CGSize(width: 640, height: 760)
        func sn(_ rr: SCNRenderer) -> CGImage {
            let im = rr.snapshot(atTime: 0, with: sz, antialiasingMode: .multisampling4X)
            var rect = CGRect(origin: .zero, size: sz)
            return im.cgImage(forProposedRect: &rect, context: nil, hints: nil)!
        }
        // crop-free whole-frame diff would include the new shirt/arms; compare face-only by hiding the body in both
        for sc in [ps, scene] { sc.rootNode.childNode(withName: "body", recursively: true)?.isHidden = true }
        let pRig = FaceRig(head: pHead)
        rig.reset(); pRig.reset(); let a = sn(r); let b = sn(pr)
        writePNG(a, to: out.appendingPathComponent("render-cache/faceonly_v3.png")); writePNG(b, to: out.appendingPathComponent("render-cache/faceonly_hairv2.png"))
        res["face_only_render_mean_abs_diff_vs_hair_v2_0_255"] = meanAbsDiff(a, b)
    } else { res["face_only_render_mean_abs_diff_vs_hair_v2_0_255"] = "hair-v2 scene not loaded" }
    let data = try! JSONSerialization.data(withJSONObject: res, options: [.prettyPrinted, .sortedKeys])
    try! data.write(to: out.appendingPathComponent("verify-results.json"))
    print(String(data: data, encoding: .utf8)!)
}
