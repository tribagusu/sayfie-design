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
    let (head, rig) = Head.build(q: q)
    head.simdPosition = V3(0, 3.66, 0)
    studio.scene.rootNode.addChildNode(head)
    if CommandLine.arguments.contains("--nomorph") { head.enumerateHierarchy { n, _ in n.morpher = nil } }
    rig.set(parsePose(arg("--pose")))
    let dist = Float(arg("--dist") ?? "2.4")!
    let v = ViewSpec(name: "headtest", azimuth: Float(arg("--az") ?? "-0.5")!, distance: dist, height: 3.66 + Float(arg("--dy") ?? "0.09")!, target: V3(0, 3.66 + Float(arg("--ty") ?? "-0.04")!, 0), fov: 24)
    let img = studio.render(v, width: 1000, height: 1000, ss: 1)
    writePNG(img, to: out.appendingPathComponent(arg("--file") ?? "render-cache/headtest.png"))
}


// ---------------------------------------------------------------- full build (casual-quiff-v3)
let draft = CommandLine.arguments.contains("--draft")
let ss = draft ? 1 : 2
let only = arg("--only")           // sheet | hero | states | compare | scene (debug)
let sceneName = "rafie-casual-quiff-v3.scn"
// earlier versions: read-only inputs for the version comparison only
let rigRoot = out.deletingLastPathComponent().appendingPathComponent("rigged-concept-study", isDirectory: true)

if stage == "full" {
    let t0 = Date()
    let rafie = SCNNode(); rafie.name = "Rafie"
    studio.scene.rootNode.addChildNode(rafie)
    rafie.addChildNode(Body.build(q: q))
    let (head, rig) = Head.build(q: q)
    head.simdPosition = Body.headPivot
    head.simdScale = V3(repeating: Body.headScale)
    head.eulerAngles = SCNVector3(0, 0, CGFloat(Body.headRoll))
    rafie.addChildNode(head)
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
    let pi = Float.pi
    // The tall hair tops out near y = 4.4 (head scale 1.16). Framing is widened instead of shortening the hair.
    let hv = ViewSpec(name: "hero", azimuth: 0.40, distance: 12.8, height: 2.50, target: V3(0, 2.32, 0), fov: 24)
    let pv = ViewSpec(name: "portrait", azimuth: 0.42, distance: 5.0, height: 3.90, target: V3(0, 3.82, 0), fov: 24)
    let fv = ViewSpec(name: "face", azimuth: 0.30, distance: 3.9, height: 3.84, target: V3(0, 3.78, 0), fov: 24)
    for v in [hv, pv, fv] { studio.addCamera(v) }
    func bodyView(_ name: String, _ az: Float) -> ViewSpec {
        ViewSpec(name: name, azimuth: az, distance: 12.8, height: 2.50, target: V3(0, 2.32, 0), fov: 24)
    }
    let turn: [(String, ViewSpec)] = [("FRONT", bodyView("s_front", 0)), ("3/4", bodyView("s_threeQuarter", 0.70)),
                                      ("SIDE", bodyView("s_side", pi / 2)), ("BACK", bodyView("s_back", pi))]
    func cache(_ n: String, _ im: CGImage) { writePNG(im, to: render.appendingPathComponent(n + ".png")) }

    var portraitImg: CGImage? = nil
    if only == nil || only == "sheet" || only == "hero" {
        let hero = shot(hv, [:], w: 1350, h: 1800)
        writePNG(hero, to: out.appendingPathComponent("hero.png")); cache("hero", hero)
        print("hero")
    }
    if only == nil || only == "sheet" || only == "compare" {
        let pimg = shot(pv, [:], w: 1100, h: 1180); cache("portrait", pimg); portraitImg = pimg
    }
    if only == nil || only == "sheet" {
        var panels: [(String, CGImage)] = []
        for (n, v) in turn { panels.append((n, shot(v, [:], w: 600, h: 1000))) }
        let notes = ["Wardrobe: plain off-white short-sleeved crew-neck T-shirt, untucked, no logo (default reading of \"simple casual shirt\"). Black shorts, dark sandals, dark backpack kept. No hoodie parts, no glasses.",
                     "Hair: tall swept-up-and-back quiff made of separate tapered swoop clumps with a lower back-sweeping row. Framing is widened for the tall hair; the hair is not shortened. Prototype study, not approved, not published."]
        writePNG(Compose.characterSheet(views: panels, portrait: portraitImg!, notes: notes), to: out.appendingPathComponent("character-sheet.png"))
        for (n, im) in panels { cache("sheet_" + n.replacingOccurrences(of: "/", with: ""), im) }
        print("character-sheet")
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
            let im = shot(fv, pose, w: 760, h: 960)
            stateImgs.append((n, im))
            cache("state_" + n.replacingOccurrences(of: " ", with: "_").lowercased(), im)
        }
        let sheet = Compose.states(stateImgs, caption: "Pose values: NEUTRAL = all controls 0.  SMILE = smile 1.0.  BLINK = blink_L 1.0, blink_R 1.0.  MOUTH OPEN = jaw_open 0.85.  Eye gaze, camera, lights and geometry are identical in all four renders. Skin, brows and lashes deform as SCNMorpher blendshapes; teeth, tongue and eyeballs move as rigid parts; the hair stays fixed to the skull. There are no glasses in any state.")
        writePNG(sheet, to: out.appendingPathComponent("facial-controls.png"))
        print("states")
    }

    // ---- version comparison from the earlier outputs (read only) and the new renders
    if only == nil || only == "compare" {
        let old = [("ORIGINAL RIG STUDY", "hoodie, glasses, v1 tufts", rigRoot.appendingPathComponent("hero.png"), rigRoot.appendingPathComponent("portrait.png")),
                   ("HAIR v2", "hoodie, glasses, compact hair", rigRoot.appendingPathComponent("hair-v2/hero.png"), rigRoot.appendingPathComponent("hair-v2/portrait.png"))]
        var cols: [(String, String, CGImage, CGImage)] = []
        for (t, s, h, p) in old {
            if let a = Compose.loadImage(h.path), let b = Compose.loadImage(p.path) { cols.append((t, s, a, b)) }
        }
        if let h3 = Compose.loadImage(out.appendingPathComponent("hero.png").path), let p3 = portraitImg {
            cols.append(("CASUAL-QUIFF v3 (this)", "T-shirt, no glasses, tall quiff", h3, p3))
        }
        let notes = ["v3 vs older: glasses removed, hoodie (hood, cowl, cords, pocket, cuffs) replaced by an off-white short-sleeve T-shirt with bare forearms, the hair rises about 0.52 head-units above the skull (v2: about 0.12), so head plus hair is roughly 1.55 times as tall as before, and it is built from separate tapered swoop clumps instead of one rounded cap.",
                     "Heroes and portraits of v1 and v2 are the saved older images; v3 uses a wider camera so the tall hair keeps a margin, so figure size differs between columns."]
        writePNG(Compose.versions(cols, notes: notes), to: out.appendingPathComponent("version-comparison.png"))
        print("version-comparison")
    }

    // ---- editable scene + control documentation
    if only == nil || only == "scene" {
        rig.reset()
        studio.apply(fv)
        rig.set(aim(fv))
        let sceneURL = out.appendingPathComponent(sceneName)
        print("scene written:", studio.scene.write(to: sceneURL, options: nil, delegate: nil, progressHandler: nil))
        var doc: [[String: Any]] = []
        for c in FaceRig.controls { doc.append(["name": c.name, "min": c.lo, "max": c.hi, "neutral": c.neutral, "mechanism": c.kind, "effect": c.doc]) }
        let data = try! JSONSerialization.data(withJSONObject: ["controls": doc, "morph_targets": Deform.names,
            "morph_nodes": ["head_skin", "brow_R_viewer", "brow_L_viewer", "lash_R_viewer", "lash_L_viewer"],
            "rigid_parts": ["eye_R_viewer", "eye_L_viewer", "rig_jaw_pivot (teeth_lower, tongue)", "teeth_upper", "hair (v3 tall quiff)"],
            "note": "Controls are unchanged from the hair-v2 study. L/R are viewer-left / viewer-right. lip_seal is an internal corrective driven by jaw_open (1 - 5*jaw_open, clamped); it is not a user control. Glasses nodes were removed in v3."] as [String: Any],
            options: [.prettyPrinted, .sortedKeys])
        try! data.write(to: out.appendingPathComponent("facial-controls.json"))
    }
    print(String(format: "done in %.1fs", Date().timeIntervalSince(t0)))
}
