import AppKit
import SceneKit
import simd

func arg(_ n: String) -> String? {
    let a = CommandLine.arguments
    if let i = a.firstIndex(of: n), i + 1 < a.count { return a[i + 1] }
    return nil
}
func parsePose(_ s: String?) -> [String: Float] {
    var r: [String: Float] = [:]
    guard let s = s else { return r }
    for kv in s.split(separator: ",") {
        let p = kv.split(separator: "=")
        if p.count == 2, let v = Float(p[1]) { r[String(p[0])] = v }
    }
    return r
}
let out = URL(fileURLWithPath: arg("--out") ?? FileManager.default.currentDirectoryPath, isDirectory: true)
let stage = arg("--stage") ?? "full"
let q: Float = CommandLine.arguments.contains("--draft") ? 1.8 : 1.0
try? FileManager.default.createDirectory(at: out.appendingPathComponent("render-cache"), withIntermediateDirectories: true)
if stage == "verify" { runVerify(out: out); exit(0) }
let studio = Studio(envURL: out.appendingPathComponent("render-cache/environment.png"))

if stage == "head" {
    Head.buildV1Hair = arg("--hair") == "v1"
    let (head, rig) = Head.build(q: q)
    if Head.buildV1Hair { head.childNode(withName: "hair", recursively: false)?.isHidden = true; head.childNode(withName: "hair_v1_reference", recursively: false)?.isHidden = false }
    head.simdPosition = V3(0, 3.66, 0)
    studio.scene.rootNode.addChildNode(head)
    if CommandLine.arguments.contains("--nomorph") { head.enumerateHierarchy { n, _ in n.morpher = nil } }
    rig.set(parsePose(arg("--pose")))
    if CommandLine.arguments.contains("--noglass") { head.childNode(withName: "glasses_frame", recursively: false)?.isHidden = true; head.childNode(withName: "glasses_lenses", recursively: false)?.isHidden = true }
    let dist = Float(arg("--dist") ?? "2.4")!
    let v = ViewSpec(name: "headtest", azimuth: Float(arg("--az") ?? "-0.5")!, distance: dist, height: 3.66 + Float(arg("--dy") ?? "0.09")!, target: V3(0, 3.66 + Float(arg("--ty") ?? "-0.04")!, 0), fov: 24)
    let img = studio.render(v, width: 1000, height: 1000, ss: 1)
    writePNG(img, to: out.appendingPathComponent(arg("--file") ?? "render-cache/headtest.png"))
}

// ---------------------------------------------------------------- full build (hair v2)
let draft = CommandLine.arguments.contains("--draft")
let ss = draft ? 1 : 2
let only = arg("--only")           // hair | hero | portrait | states | scene (debug)
// the supplied hairstyle reference is READ ONLY and used for the silhouette check sheet only
let refPath = "/Users/agent/.hermes/profiles/sayfie-cmo/cache/images/img_6e930bb18f62.png"
let sceneName = "rafie-rig-hair-v2.scn"

if stage == "full" {
    let t0 = Date()
    let rafie = SCNNode(); rafie.name = "Rafie"
    studio.scene.rootNode.addChildNode(rafie)
    rafie.addChildNode(Body.build(q: q))
    Head.buildV1Hair = true          // previous hair is built hidden, only for the comparison; removed before saving the scene
    let (head, rig) = Head.build(q: q)
    head.simdPosition = Body.headPivot
    head.simdScale = V3(repeating: Body.headScale)
    head.eulerAngles = SCNVector3(0, 0, CGFloat(Body.headRoll))
    rafie.addChildNode(head)
    let hairNew = head.childNode(withName: "hair", recursively: false)!
    let hairOld = head.childNode(withName: "hair_v1_reference", recursively: false)!
    func useOldHair(_ old: Bool) { hairNew.isHidden = old; hairOld.isHidden = !old }
    print(String(format: "geometry built in %.1fs", Date().timeIntervalSince(t0)))

    // gaze: the eyes look at the render camera (clamped), through the rig's own look_x / look_y controls
    func aim(_ view: ViewSpec) -> [String: Float] {
        let cam = studio.rig.simdConvertPosition(V3(view.target.x, view.height, view.target.z + view.distance), to: nil)
        guard let eye = head.childNode(withName: "eye_R_viewer", recursively: false) else { return [:] }
        let local = head.simdConvertPosition(cam, from: nil) - eye.simdPosition
        let yaw = max(-0.35, min(0.35, atan2(local.x, local.z)))
        let pitch = max(-0.22, min(0.22, atan2(local.y, simd_length(V2(local.x, local.z)))))
        return ["look_x": yaw / 0.35, "look_y": pitch / 0.22]
    }
    func shot(_ v: ViewSpec, _ pose: [String: Float], w: Int, h: Int, ss: Int = ss) -> CGImage {
        rig.reset()
        studio.apply(v)
        var p = aim(v); for (k, x) in pose { p[k] = x }
        rig.set(p)
        return studio.render(v, width: w, height: h, ss: ss)
    }

    let render = out.appendingPathComponent("render-cache", isDirectory: true)
    let hv = ViewSpec(name: "hero", azimuth: 0.40, distance: 11.6, height: 2.55, target: V3(0, 2.0, 0), fov: 24)
    let pv = ViewSpec(name: "portrait", azimuth: 0.42, distance: 3.4, height: 3.62, target: V3(0, 3.40, 0), fov: 24)
    let fv = ViewSpec(name: "face", azimuth: 0.30, distance: 2.35, height: 3.66, target: V3(0, 3.60, 0), fov: 24)
    for v in [hv, pv, fv] { studio.addCamera(v) }

    // head-and-shoulders views for comparison and turnaround: same camera distance, only the rig azimuth differs
    func headView(_ name: String, _ az: Float, dist: Float = 3.25, height: Float = 3.64, ty: Float = 3.60) -> ViewSpec {
        ViewSpec(name: name, azimuth: az, distance: dist, height: height, target: V3(0, ty, 0), fov: 24)
    }
    let pi = Float.pi
    let turn: [(String, ViewSpec)] = [("FRONT", headView("t_front", 0)), ("3/4", headView("t_threeQuarter", 0.62)),
                                      ("SIDE", headView("t_side", pi / 2)), ("BACK", headView("t_back", pi))]

    // ---- old vs new hair: same model, same cameras, same lights, same pose; only the hair node differs
    if only == nil || only == "hair" {
        var oldImgs: [CGImage] = [], newImgs: [CGImage] = []
        for (_, v) in turn {
            useOldHair(true);  oldImgs.append(shot(v, [:], w: 560, h: 700))
            useOldHair(false); newImgs.append(shot(v, [:], w: 560, h: 700))
        }
        let labels = turn.map { $0.0 }
        writePNG(Compose.hairComparison(old: oldImgs, new: newImgs, labels: labels), to: out.appendingPathComponent("hair-comparison.png"))
        print("hair-comparison")
        // silhouette check against the supplied reference (read-only): reference head crops over new renders at matching angles
        if let ref = Compose.loadImage(refPath) {
            let rects: [(Int, Int)] = [(30, 12), (252, 12), (470, 12), (698, 12)]   // front, 3/4, side, back crops of the reference sheet
            let crops = rects.map { Compose.crop(ref, x: $0.0, y: $0.1, w: 175, h: 205) }
            // reference 3/4 and side views face the viewer's left, same as the model's views, so the angles line up
            var match: [CGImage] = []
            for (n, az) in [("m_front", Float(0)), ("m_q", 0.62), ("m_side", pi / 2), ("m_back", pi)] {
                match.append(shot(headView(n, az, dist: 2.55, height: 3.68, ty: 3.66), [:], w: 560, h: 656))
            }
            writePNG(Compose.silhouetteCheck(ref: crops, new: match, labels: labels), to: out.appendingPathComponent("silhouette-check.png"))
            print("silhouette-check")
        }
    }
    useOldHair(false)

    // ---- turnaround (new geometry only): front, 3/4, side, back, close portrait, crown (high angle)
    if only == nil || only == "turnaround" {
        var panels: [(String, CGImage)] = []
        for (n, v) in turn { panels.append((n, shot(v, [:], w: 700, h: 820))) }
        let close = headView("t_close", 0.45, dist: 2.35, height: 3.70, ty: 3.66)
        panels.append(("CLOSE PORTRAIT", shot(close, [:], w: 700, h: 820)))
        let crown = headView("t_crown", 2.5, dist: 2.7, height: 5.25, ty: 3.78)
        panels.append(("CROWN, HIGH BACK ANGLE", shot(crown, [:], w: 700, h: 820)))
        writePNG(Compose.turnaround(panels), to: out.appendingPathComponent("hair-turnaround.png"))
        print("hair-turnaround")
    }

    if only == nil || only == "hero" {
        writePNG(shot(hv, [:], w: 1350, h: 1800), to: out.appendingPathComponent("hero.png"))
        print("hero")
    }
    if only == nil || only == "portrait" {
        writePNG(shot(pv, [:], w: 1100, h: 1180), to: out.appendingPathComponent("portrait.png"))
        print("portrait")
    }

    // ---- the four required states: same model, same camera, only rig controls differ
    let statePoses: [(String, [String: Float])] = [
        ("NEUTRAL", [:]),
        ("SMILE", ["smile": 1.0]),
        ("BLINK", ["blink_L": 1.0, "blink_R": 1.0]),
        ("MOUTH OPEN", ["jaw_open": 0.85]),
    ]
    if only == nil || only == "states" {
        var stateImgs: [(String, CGImage)] = []
        for (n, pose) in statePoses {
            let im = shot(fv, pose, w: 640, h: 760)
            stateImgs.append((n, im))
            writePNG(im, to: render.appendingPathComponent("state_" + n.replacingOccurrences(of: " ", with: "_").lowercased() + ".png"))
        }
        let sheet = Compose.states(stateImgs, caption: "Hair v2. Pose values: NEUTRAL = all controls 0.  SMILE = smile 1.0.  BLINK = blink_L 1.0, blink_R 1.0.  MOUTH OPEN = jaw_open 0.85.  Eye gaze, camera, lights and geometry are identical in all four renders. Skin, brows and lashes deform as SCNMorpher blendshapes; teeth, tongue and eyeballs move as rigid parts; glasses and hair stay fixed to the skull.")
        writePNG(sheet, to: out.appendingPathComponent("facial-controls.png"))
        print("states")
    }

    // ---- editable scene + control documentation (the hidden previous hair is removed so the scene holds only the new hair)
    if only == nil || only == "scene" {
        hairOld.removeFromParentNode()
        rig.reset()
        studio.apply(fv)
        rig.set(aim(fv))
        let sceneURL = out.appendingPathComponent(sceneName)
        print("scene written:", studio.scene.write(to: sceneURL, options: nil, delegate: nil, progressHandler: nil))
        var doc: [[String: Any]] = []
        for c in FaceRig.controls { doc.append(["name": c.name, "min": c.lo, "max": c.hi, "neutral": c.neutral, "mechanism": c.kind, "effect": c.doc]) }
        let data = try! JSONSerialization.data(withJSONObject: ["controls": doc, "morph_targets": Deform.names,
            "morph_nodes": ["head_skin", "brow_R_viewer", "brow_L_viewer", "lash_R_viewer", "lash_L_viewer"],
            "rigid_parts": ["eye_R_viewer", "eye_L_viewer", "rig_jaw_pivot (teeth_lower, tongue)", "teeth_upper", "glasses_frame", "glasses_lenses", "hair (v2)"],
            "note": "Unchanged from the parent study. L/R are viewer-left / viewer-right. lip_seal is an internal corrective driven by jaw_open (1 - 5*jaw_open, clamped); it is not a user control."] as [String: Any],
            options: [.prettyPrinted, .sortedKeys])
        try! data.write(to: out.appendingPathComponent("facial-controls.json"))
    }
    print(String(format: "done in %.1fs", Date().timeIntervalSince(t0)))
}
