import AppKit
import SceneKit
import simd

func arg(_ n: String) -> String? {
    let a = CommandLine.arguments
    if let i = a.firstIndex(of: n), i + 1 < a.count { return a[i + 1] }
    return nil
}
let out = URL(fileURLWithPath: arg("--out") ?? FileManager.default.currentDirectoryPath, isDirectory: true)
let stage = arg("--stage") ?? "full"
let q: Float = CommandLine.arguments.contains("--draft") ? 1.8 : 1.0
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let studio = Studio(envURL: out.appendingPathComponent("render-cache/environment.png"))
if stage == "head" {
    for (x, y) in [(0.108 as Float, 0.0 as Float), (0.108, 0.05), (0.108, -0.05), (0.0, 0.0), (0.2, 0.0)] {
        if let (pp, _) = rayHit({ Head.skin($0, openEyes: false) }, origin: V3(x, y, 0.6), dir: V3(0, 0, -1), maxDist: 1) { print("skin z at", x, y, pp.z) }
    }
    let head = Head.build(q: q)
    head.simdPosition = V3(0, 3.66, 0)
    studio.scene.rootNode.addChildNode(head)
    if CommandLine.arguments.contains("--noglass") { head.childNode(withName: "glasses_frame", recursively: false)?.isHidden = true; head.childNode(withName: "glasses_lenses", recursively: false)?.isHidden = true }
    let dist = Float(arg("--dist") ?? "2.4")!
    let v = ViewSpec(name: "headtest", azimuth: Float(arg("--az") ?? "-0.5")!, distance: dist, height: 3.66 + Float(arg("--dy") ?? "0.09")!, target: V3(0, 3.66 + Float(arg("--ty") ?? "-0.04")!, 0), fov: 24)
    let img = studio.render(v, width: 1000, height: 1000, ss: 1)
    writePNG(img, to: out.appendingPathComponent("render-cache/headtest.png"))
}


// ---------------------------------------------------------------- full build
func dims(_ url: URL) -> (Int, Int) {
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil), let im = CGImageSourceCreateImageAtIndex(src, 0, nil) else { return (0, 0) }
    return (im.width, im.height)
}

if stage == "full" || stage == "body" {
    let t0 = Date()
    let rafie = SCNNode(); rafie.name = "Rafie"
    studio.scene.rootNode.addChildNode(rafie)
    let bodyNode = Body.build(q: q)
    rafie.addChildNode(bodyNode)
    let head = Head.build(q: q)
    head.simdPosition = Body.headPivot
    head.simdScale = V3(repeating: Body.headScale)
    rafie.addChildNode(head)
    print(String(format: "geometry built in %.1fs", Date().timeIntervalSince(t0)))

    // gaze control: aims both eyes at the render camera, clamped to a natural range
    func aimEyes(_ view: ViewSpec) {
        let cam = studio.rig.simdConvertPosition(V3(view.target.x, view.height, view.target.z + view.distance), to: nil)
        for name in ["eye_R_viewer", "eye_L_viewer"] {
            guard let eye = head.childNode(withName: name, recursively: false) else { continue }
            let local = head.simdConvertPosition(cam, from: nil) - eye.simdPosition
            let yaw = max(-0.42, min(0.42, atan2(local.x, local.z)))
            let pitch = max(-0.2, min(0.2, -atan2(local.y, simd_length(V2(local.x, local.z)))))
            eye.eulerAngles = SCNVector3(CGFloat(pitch), CGFloat(yaw), 0)
        }
    }

    let tgt = V3(0, 2.02, 0)
    let full: [(String, Float)] = [("front", 0), ("threeQuarter", 0.62), ("side", Float.pi / 2), ("back", Float.pi)]
    var specs: [String: ViewSpec] = [:]
    for (n, az) in full { specs[n] = ViewSpec(name: n, azimuth: az, distance: 10.4, height: 2.35, target: tgt, fov: 24) }
    specs["hero"] = ViewSpec(name: "hero", azimuth: 0.52, distance: 11.6, height: 2.55, target: V3(0, 2.0, 0), fov: 24)
    specs["portrait"] = ViewSpec(name: "portrait", azimuth: 0.42, distance: 4.2, height: 3.72, target: V3(0, 3.5, 0), fov: 24)
    for (_, v) in specs { studio.addCamera(v) }

    let render = out.appendingPathComponent("render-cache", isDirectory: true)
    var figs: [(String, CGImage, CGFloat)] = []
    let draft = CommandLine.arguments.contains("--draft")
    let ss = draft ? 1 : 2
    let fw = 760, fh = 1280
    let labels = ["front": "FRONT", "threeQuarter": "3/4", "side": "SIDE", "back": "BACK"]
    for (n, _) in full {
        let v = specs[n]!
        aimEyes(v)
        let img = studio.render(v, width: fw, height: fh, ss: ss, transparent: true)
        writePNG(img, to: render.appendingPathComponent("view_\(n).png"))
        // feet row fraction
        studio.apply(v)
        let feet = studio.renderer.projectPoint(SCNVector3(0, 0, 0))
        figs.append((labels[n]!, img, CGFloat(fh) - CGFloat(feet.y) > 0 ? (CGFloat(fh) - CGFloat(feet.y)) / CGFloat(fh) : 0.93))
        print("view", n)
    }
    // hero
    let hv = specs["hero"]!
    aimEyes(hv)
    let hw = 1350, hh = 1800
    let hero = studio.render(hv, width: hw, height: hh, ss: ss)
    writePNG(hero, to: out.appendingPathComponent("hero.png"))
    // portrait
    let pv = specs["portrait"]!
    aimEyes(pv)
    let portrait = studio.render(pv, width: 1200, height: 1400, ss: ss)
    writePNG(portrait, to: out.appendingPathComponent("portrait.png"))

    // detail close-ups (same model, other cameras)
    var details: [(String, CGImage)] = []
    let dv: [(String, ViewSpec)] = [
        ("SANDALS", ViewSpec(name: "d1", azimuth: 0.7, distance: 4.0, height: 0.7, target: V3(0, 0.18, 0.1), fov: 24)),
        ("HOOD + PACK", ViewSpec(name: "d2", azimuth: Float.pi - 0.5, distance: 6.0, height: 3.2, target: V3(0, 2.75, -0.2), fov: 24)),
        ("PROFILE", ViewSpec(name: "d3", azimuth: Float.pi / 2, distance: 3.6, height: 3.7, target: V3(0, 3.62, 0.0), fov: 24))]
    for (n, v) in dv {
        aimEyes(v)
        details.append((n, studio.render(v, width: 600, height: 520, ss: ss)))
    }

    // material swatches: real spheres with the model's own materials, hair/skin/etc
    let hidden = rafie; hidden.isHidden = true
    let sw: [(String, SCNMaterial)] = [("SKIN", Mats.skin()), ("HAIR", Mats.hair()), ("HOODIE", Mats.hoodie()), ("SHORTS", Mats.shorts()),
                                       ("FRAME", Mats.glasses()), ("PACK", Mats.backpack()), ("STRAP", Mats.strap())]
    let swRoot = SCNNode(); swRoot.name = "swatch_row"
    studio.scene.rootNode.addChildNode(swRoot)
    for (i, m) in sw.enumerated() {
        let g = SCNSphere(radius: 0.42); g.segmentCount = 64
        g.materials = [m.1]
        let n = SCNNode(geometry: g); n.name = "swatch_" + m.0
        n.simdPosition = V3((Float(i) - 3) * 1.0, 0.0, 0)
        swRoot.addChildNode(n)
    }
    let sv = ViewSpec(name: "swatches", azimuth: 0, distance: 12, height: 0, target: V3(0, 0, 0), fov: 7.2)
    studio.backdrop.isHidden = true
    let swImg = studio.render(sv, width: 1500, height: 260, ss: ss, transparent: true)
    var swLabels: [(String, CGFloat)] = []
    let swVH = 2 * 12 * tan(Double(sv.fov) * Double.pi / 360)
    let swVW = swVH * 1500.0 / 260.0
    for (i, m) in sw.enumerated() { swLabels.append((m.0, CGFloat(0.5 + Double(i - 3) / swVW))) }
    swRoot.removeFromParentNode(); hidden.isHidden = false
    studio.backdrop.isHidden = false

    let sheetImg = Sheet.compose(figures: figs, portrait: portrait, swatches: swImg, swatchLabels: swLabels, details: details)
    writePNG(sheetImg, to: out.appendingPathComponent("character-sheet.png"))

    // ------------------------------------------------ editable scene + verification
    let sceneURL = out.appendingPathComponent("rafie.scn")
    studio.apply(specs["hero"]!)
    aimEyes(specs["hero"]!)
    let wrote = studio.scene.write(to: sceneURL, options: nil, delegate: nil, progressHandler: nil)
    print("scene written:", wrote)
    var reload: [String: Any] = [:]
    if let sc = try? SCNScene(url: sceneURL, options: nil) {
        var geo = 0, tris = 0, mats = Set<String>(), cams = [String](), lights = [String]()
        sc.rootNode.enumerateHierarchy { n, _ in
            if let g = n.geometry {
                geo += 1
                for e in g.elements { tris += e.primitiveCount }
                for m in g.materials { mats.insert(m.name ?? "?") }
            }
            if n.camera != nil, let nm = n.name { cams.append(nm) }
            if n.light != nil, let nm = n.name { lights.append(nm) }
        }
        reload = ["geometry_nodes": geo, "triangles": tris, "materials": mats.sorted(), "cameras": cams.sorted(), "lights": lights.sorted()]
    }
    var usdz = false
    let usdzURL = out.appendingPathComponent("rafie.usdz")
    // optional interoperable export of the character only (no studio rig)
    let exportScene = SCNScene()
    exportScene.rootNode.addChildNode(rafie.clone())
    usdz = exportScene.write(to: usdzURL, options: nil, delegate: nil, progressHandler: nil)
    print("usdz written:", usdz)

    var files: [[String: Any]] = []
    for f in ["character-sheet.png", "hero.png", "portrait.png"] {
        let d = dims(out.appendingPathComponent(f)); files.append(["file": f, "width": d.0, "height": d.1])
    }
    let sizeOf: (String) -> Int = { (try? FileManager.default.attributesOfItem(atPath: out.appendingPathComponent($0).path)[.size] as? Int) ?? 0 }
    files.append(["file": "rafie.scn", "kind": "SceneKit scene: geometry, materials, 4 lights, cameras", "bytes": sizeOf("rafie.scn")])
    if usdz { files.append(["file": "rafie.usdz", "kind": "optional interoperable export of the character geometry and materials", "bytes": sizeOf("rafie.usdz")]) }
    let manifest: [String: Any] = [
        "title": "RAFIE / FIE - CLAUDE CHARACTER STUDY",
        "renderer": "SceneKit SCNRenderer offscreen (Metal) on \(studio.deviceName), PBR materials, forward shadows, SSAO",
        "quality": draft ? "draft" : "final",
        "generated_at": ISO8601DateFormatter().string(from: Date()),
        "deliverables": files,
        "scene_reload_check": reload,
        "source": ["src/Common.swift", "src/Head.swift", "src/Body.swift", "src/Studio.swift", "src/Sheet.swift", "src/main.swift", "src/SDF.swift (copied from v1)", "src/Mesher.swift (copied from v1)", "build.sh"],
        "not_included": ["rig", "skeleton", "blendshapes / expression set", "animation", "lip-sync"]
    ]
    let data = try! JSONSerialization.data(withJSONObject: manifest, options: [.prettyPrinted, .sortedKeys])
    try! data.write(to: out.appendingPathComponent("manifest.json"))
    print(String(format: "done in %.1fs", Date().timeIntervalSince(t0)))
}
