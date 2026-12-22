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
    if CommandLine.arguments.contains("--noglass") { head.childNode(withName: "glasses_frame", recursively: false)?.isHidden = true; head.childNode(withName: "glasses_lenses", recursively: false)?.isHidden = true }
    let dist = Float(arg("--dist") ?? "2.4")!
    let v = ViewSpec(name: "headtest", azimuth: Float(arg("--az") ?? "-0.5")!, distance: dist, height: 3.66 + Float(arg("--dy") ?? "0.09")!, target: V3(0, 3.66 + Float(arg("--ty") ?? "-0.04")!, 0), fov: 24)
    let img = studio.render(v, width: 1000, height: 1000, ss: 1)
    writePNG(img, to: out.appendingPathComponent(arg("--file") ?? "render-cache/headtest.png"))
}

// ---------------------------------------------------------------- full build
func dims(_ url: URL) -> (Int, Int) {
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil), let im = CGImageSourceCreateImageAtIndex(src, 0, nil) else { return (0, 0) }
    return (im.width, im.height)
}

let conceptPath = "/Users/agent/biz/sayfie/design/rafie-3d/concepts/rafie-character-sheet-v4.png"
let draft = CommandLine.arguments.contains("--draft")
let ss = draft ? 1 : 2
let only = arg("--only")           // hero | portrait | states | video | scene ... (debug)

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
    let hv = ViewSpec(name: "hero", azimuth: 0.40, distance: 11.6, height: 2.55, target: V3(0, 2.0, 0), fov: 24)
    let pv = ViewSpec(name: "portrait", azimuth: Float(arg("--paz") ?? "0.42")!, distance: Float(arg("--pdist") ?? "3.4")!, height: Float(arg("--ph") ?? "3.62")!, target: V3(0, Float(arg("--pty") ?? "3.40")!, 0), fov: 24)
    let fv = ViewSpec(name: "face", azimuth: Float(arg("--faz") ?? "0.30")!, distance: Float(arg("--fdist") ?? "2.35")!, height: Float(arg("--fh") ?? "3.66")!, target: V3(0, Float(arg("--fty") ?? "3.60")!, 0), fov: 24)
    for v in [hv, pv, fv] { studio.addCamera(v) }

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
    var stateImgs: [(String, CGImage)] = []
    if only == nil || only == "states" {
        for (n, pose) in statePoses {
            let im = shot(fv, pose, w: 640, h: 760)
            stateImgs.append((n, im))
            writePNG(im, to: render.appendingPathComponent("state_" + n.replacingOccurrences(of: " ", with: "_").lowercased() + ".png"))
        }
        let sheet = Compose.states(stateImgs, caption: "Pose values: NEUTRAL = all controls 0.  SMILE = smile 1.0.  BLINK = blink_L 1.0, blink_R 1.0.  MOUTH OPEN = jaw_open 0.85.  Eye gaze, camera, lights and geometry are identical in all four renders. Skin, brows and lashes deform as SCNMorpher blendshapes; teeth, tongue and eyeballs move as rigid parts; glasses stay fixed to the skull.")
        writePNG(sheet, to: out.appendingPathComponent("facial-controls.png"))
        print("states")
    }

    // ---- side-by-side with the image concept
    if only == nil || only == "comparison" {
        if let concept = Compose.loadImage(conceptPath), let r3d = Compose.loadImage(out.appendingPathComponent("portrait.png").path) {
            let crop = Compose.crop(concept, x: 1172, y: 0, w: 500, h: 540)
            let notes = [
                "Honest read: this is a rebuild in geometry that targets the concept by eye. No pixel of the concept is used in the 3D render, and the PNG was not converted.",
                "Visible mismatches: the 3D face is rounder and wider with a shorter chin; the concept has a narrower oval face, finer lids and lashes, and softer skin shading.",
                "Hair is the biggest gap: chunky sculpted clumps versus many fine soft strands. The hoodie has a low rolled collar, not the concept's big soft hood. Lighting and materials are simpler.",
            ]
            writePNG(Compose.comparison(concept: crop, render: r3d, notes: notes), to: out.appendingPathComponent("comparison.png"))
            print("comparison")
        }
    }

    // ---- short loop that exercises the named controls
    func bump(_ t: Float, _ a: Float, _ b: Float, _ c: Float, _ d: Float) -> Float {
        if t <= a || t >= d { return 0 }
        if t < b { return sstep(a, b, t) }
        if t <= c { return 1 }
        return 1 - sstep(c, d, t)
    }
    func controlsAt(_ t: Float) -> [String: Float] {
        let blink = bump(t, 2.00, 2.12, 2.14, 2.34)
        return ["smile": bump(t, 0.35, 0.95, 1.35, 1.85),
                "blink_L": blink, "blink_R": blink,
                "jaw_open": 0.9 * bump(t, 2.55, 2.80, 3.00, 3.30),
                "brow_raise": 0.5 * bump(t, 2.45, 2.80, 3.00, 3.40)]
    }
    if only == nil || only == "video" {
        let fps = 24, secs: Float = 4.0, n = Int(secs * Float(fps))
        let fdir = render.appendingPathComponent("frames", isDirectory: true)
        try? FileManager.default.removeItem(at: fdir)
        try? FileManager.default.createDirectory(at: fdir, withIntermediateDirectories: true)
        for i in 0..<n {
            let t = Float(i) / Float(fps)
            let im = shot(fv, controlsAt(t), w: 720, h: 856, ss: draft ? 1 : 2)
            writePNG(im, to: fdir.appendingPathComponent(String(format: "f%03d.png", i)))
        }
        print("frames", n)
        let p = Process()
        p.executableURL = URL(fileURLWithPath: "/opt/homebrew/bin/ffmpeg")
        p.arguments = ["-y", "-loglevel", "error", "-framerate", "\(fps)", "-i", fdir.appendingPathComponent("f%03d.png").path,
                       "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-movflags", "+faststart", "-an",
                       out.appendingPathComponent("facial-demo.mp4").path]
        try? p.run(); p.waitUntilExit()
        print("ffmpeg exit", p.terminationStatus)
    }

    // ---- editable scene + control documentation
    if only == nil || only == "scene" {
        rig.reset()
        studio.apply(fv)
        rig.set(aim(fv))
        let sceneURL = out.appendingPathComponent("rafie-rig.scn")
        print("scene written:", studio.scene.write(to: sceneURL, options: nil, delegate: nil, progressHandler: nil))
        var doc: [[String: Any]] = []
        for c in FaceRig.controls { doc.append(["name": c.name, "min": c.lo, "max": c.hi, "neutral": c.neutral, "mechanism": c.kind, "effect": c.doc]) }
        let data = try! JSONSerialization.data(withJSONObject: ["controls": doc, "morph_targets": Deform.names,
            "morph_nodes": ["head_skin", "brow_R_viewer", "brow_L_viewer", "lash_R_viewer", "lash_L_viewer"],
            "rigid_parts": ["eye_R_viewer", "eye_L_viewer", "rig_jaw_pivot (teeth_lower, tongue)", "teeth_upper", "glasses_frame", "glasses_lenses", "hair"],
            "note": "L/R are viewer-left / viewer-right. lip_seal is an internal corrective driven by jaw_open (1 - 5*jaw_open, clamped); it is not a user control."] as [String: Any],
            options: [.prettyPrinted, .sortedKeys])
        try! data.write(to: out.appendingPathComponent("facial-controls.json"))
    }
    print(String(format: "done in %.1fs", Date().timeIntervalSince(t0)))
}
