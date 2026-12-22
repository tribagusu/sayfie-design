// build_rafie.swift - entry point. Builds Rafie procedurally in SceneKit, saves the editable
// scene (rafie.scn), renders the hero portrait, turnaround and expression sheets offscreen with
// Metal, re-loads rafie.scn to prove it renders, and writes result.json with render checks.
//
// Build + run: see build.sh. Helpers live in src/*.swift; tools/combine.swift merges them with this
// file into .build/rafie_combined.swift, which runs with plain `swift -O` script mode.
// Flags: --out <dir>   output directory (default: current directory)
//        --draft       coarser meshes for fast iteration
//        --hero-only   stop after the hero render
import AppKit
import SceneKit
import simd

enum BuildRafie {
    static func arg(_ name: String) -> String? {
        let a = CommandLine.arguments
        if let i = a.firstIndex(of: name), i + 1 < a.count { return a[i + 1] }
        return nil
    }

    static func main() {
        let t0 = Date()
        let out = URL(fileURLWithPath: arg("--out") ?? FileManager.default.currentDirectoryPath, isDirectory: true)
        let draft = CommandLine.arguments.contains("--draft")
        let heroOnly = CommandLine.arguments.contains("--hero-only")
        let fm = FileManager.default
        let viewsDir = out.appendingPathComponent("views", isDirectory: true)
        let checksDir = out.appendingPathComponent("checks", isDirectory: true)
        try? fm.createDirectory(at: viewsDir, withIntermediateDirectories: true)
        try? fm.createDirectory(at: checksDir, withIntermediateDirectories: true)

        func path(_ name: String) -> URL { out.appendingPathComponent(name) }
        func save(_ img: CGImage, _ url: URL) {
            let ok = Materials.writePNG(img, to: url)
            print("  wrote \(url.lastPathComponent) \(img.width)x\(img.height) ok=\(ok)")
        }

        print("Rafie v1 build (\(draft ? "draft" : "final") quality)")
        let mats = Materials(textureDir: out.appendingPathComponent("textures", isDirectory: true))
        let builder = RafieBuilder(materials: mats, quality: draft ? 1.8 : 1.0)
        let rafie = builder.build()
        let studio = Studio(materials: mats)
        studio.scene.rootNode.addChildNode(rafie)
        print(String(format: "Geometry built in %.1fs", Date().timeIntervalSince(t0)))

        var result: [String: Any] = [:]
        var checks: [String: Any] = [:]
        result["generated_at"] = ISO8601DateFormatter().string(from: Date())
        result["renderer"] = "SceneKit SCNRenderer offscreen (Metal) on \(studio.deviceName)"
        result["quality"] = draft ? "draft" : "final"

        // ---------------------------------------------------------------- hero
        let heroAz: Float = -0.56
        let heroTarget = V3(0, 2.02, 0)
        studio.setView(azimuth: heroAz, distance: 11.6, cameraHeight: 2.55, target: heroTarget, fov: 24)
        ExpressionRig.apply(.happy, to: rafie, head: builder.headModel, lookAtWorld: studio.cameraWorldPosition)
        print("Render hero")
        let heroW = 1600, heroH = 2000
        let hero = studio.render(width: heroW, height: heroH, supersample: 2)
        save(hero, path("rafie-hero.png"))
        let heroMask = studio.renderMask(width: heroW, height: heroH)
        save(heroMask, checksDir.appendingPathComponent("rafie-hero-mask.png"))
        var heroCheck = Validate.imageStats(hero)
        heroCheck.merge(Validate.coverage(heroMask, beauty: hero)) { a, _ in a }
        // sample rendered skin on the lit cheek and the nose bridge (render-space colour check)
        if let head = rafie.childNode(withName: "head", recursively: true) {
            let cheekLocal = V3(-0.24, -0.11, 0.0)
            if let (p, _) = rayHit({ builder.headModel.full($0) }, origin: V3(cheekLocal.x, cheekLocal.y, 1.2), dir: V3(0, 0, -1)) {
                let w = head.simdConvertPosition(p, to: nil)
                let s = studio.project(w)
                heroCheck["skin_sample_lit_cheek"] = Validate.sample(hero, x: Int(s.x), y: heroH - Int(s.y))
            }
            if let (p, _) = rayHit({ builder.headModel.full($0) }, origin: V3(0.0, 0.2, 1.2), dir: V3(0, 0, -1)) {
                let w = head.simdConvertPosition(p, to: nil)
                let s = studio.project(w)
                heroCheck["skin_sample_forehead"] = Validate.sample(hero, x: Int(s.x), y: heroH - Int(s.y))
            }
        }
        heroCheck["gaze_error_deg_vs_camera"] = gazeError(rafie, camera: studio.cameraWorldPosition)
        checks["hero"] = heroCheck
        print("  hero check: \(heroCheck)")

        // ---------------------------------------------------------------- save editable scene
        let scnURL = path("rafie.scn")
        let scnOK = studio.scene.write(to: scnURL, options: nil, delegate: nil, progressHandler: nil)
        print("  wrote rafie.scn ok=\(scnOK)")
        result["scn_written"] = scnOK

        if heroOnly {
            result["checks"] = checks
            writeJSON(result, path("result-hero-only.json"))
            return
        }

        // ---------------------------------------------------------------- turnaround
        print("Render turnaround")
        let turnTarget = V3(0, 2.0, 0)
        studio.setView(azimuth: 0, distance: 17.5, cameraHeight: 2.2, target: turnTarget, fov: 16.5)
        var turnExpr = Expression.happy
        turnExpr.gaze = V2(0, 0.04)
        ExpressionRig.apply(turnExpr, to: rafie, head: builder.headModel, lookAtWorld: nil)
        let views: [(String, String, Float)] = [("front", "Front", 0), ("three-quarter", "Three-quarter", 45),
                                                ("side", "Side (right profile)", 90), ("back-three-quarter", "Back three-quarter", 135),
                                                ("back", "Back", 180)]
        var panels: [CGImage] = []
        var turnChecks: [String: Any] = [:]
        let geoSignature = signature(rafie)
        for (key, _, deg) in views {
            rafie.simdOrientation = simd_quatf(angle: deg * .pi / 180, axis: V3(0, 1, 0))
            let img = studio.render(width: 720, height: 1100, supersample: 2)
            let mask = studio.renderMask(width: 720, height: 1100)
            save(img, viewsDir.appendingPathComponent("turnaround-\(key).png"))
            var c = Validate.imageStats(img)
            c.merge(Validate.coverage(mask, beauty: img)) { a, _ in a }
            c["root_yaw_deg"] = deg
            c["geometry_signature"] = signature(rafie)
            turnChecks[key] = c
            panels.append(img)
        }
        rafie.simdOrientation = simd_quatf(angle: 0, axis: V3(0, 1, 0))
        let turnSheet = Sheet.row(panels, captions: views.map { $0.1 },
                                  title: "Rafie v1 turnaround",
                                  subtitle: "Same mesh and pose in every view, only the character root is rotated. Draft for founder review.")
        save(turnSheet, path("rafie-turnaround.png"))
        let sigs = turnChecks.values.compactMap { ($0 as? [String: Any])?["geometry_signature"] as? String }
        checks["turnaround"] = ["views": turnChecks, "sheet": Validate.imageStats(turnSheet),
                                "same_geometry_all_views": Set(sigs).count == 1 && sigs.first == geoSignature,
                                "geometry_signature": geoSignature]

        // ---------------------------------------------------------------- expressions
        print("Render expressions")
        var exprPanels: [CGImage] = []
        var exprChecks: [String: Any] = [:]
        for e in Expression.all {
            ExpressionRig.apply(e, to: rafie, head: builder.headModel, lookAtWorld: nil)
            let headC = rafie.childNode(withName: "head", recursively: true)!.simdWorldPosition + V3(0, 0.08, 0)
            studio.setView(azimuth: -0.38, distance: 6.4, cameraHeight: headC.y + 0.1, target: headC, fov: 13.5)
            if e.gaze == nil { ExpressionRig.apply(e, to: rafie, head: builder.headModel, lookAtWorld: studio.cameraWorldPosition) }
            let img = studio.render(width: 900, height: 900, supersample: 2)
            let mask = studio.renderMask(width: 900, height: 900)
            save(img, viewsDir.appendingPathComponent("expression-\(e.name).png"))
            var c = Validate.imageStats(img)
            let cov = Validate.coverage(mask, beauty: img)
            c["character_pixels_clipped_white_fraction"] = cov["character_pixels_clipped_white_fraction"]
            c["coverage_fraction"] = cov["coverage_fraction"]
            exprChecks[e.name] = c
            exprPanels.append(img)
        }
        let exprSheet = Sheet.row(exprPanels, captions: ["Happy", "Thinking", "Surprised"],
                                  title: "Rafie v1 expressions",
                                  subtitle: "Driven only by named face nodes: brows, lids, eye gaze, mouth shapes and head pivot.")
        save(exprSheet, path("rafie-expressions.png"))
        checks["expressions"] = ["views": exprChecks, "sheet": Validate.imageStats(exprSheet)]

        // restore hero state so later edits start from the hero setup
        studio.setView(azimuth: heroAz, distance: 11.6, cameraHeight: 2.55, target: heroTarget, fov: 24)
        ExpressionRig.apply(.happy, to: rafie, head: builder.headModel, lookAtWorld: studio.cameraWorldPosition)

        // ---------------------------------------------------------------- reload rafie.scn and render it
        print("Reload rafie.scn")
        var reload: [String: Any] = ["loaded": false]
        if let loaded = try? SCNScene(url: scnURL, options: nil) {
            let r = SCNRenderer(device: MTLCreateSystemDefaultDevice(), options: nil)
            r.scene = loaded
            r.pointOfView = loaded.rootNode.childNode(withName: "camera", recursively: true)
            let snap = r.snapshot(atTime: 0, with: CGSize(width: 800, height: 1000), antialiasingMode: .multisampling4X)
            var rect = CGRect(x: 0, y: 0, width: 800, height: 1000)
            if let cg = snap.cgImage(forProposedRect: &rect, context: nil, hints: nil) {
                let img = Studio.resample(cg, width: 800, height: 1000)
                save(img, checksDir.appendingPathComponent("rafie-scn-reload-render.png"))
                let heroSmall = Studio.resample(hero, width: 800, height: 1000)
                reload = ["loaded": true, "render": Validate.imageStats(img),
                          "mean_abs_diff_vs_hero_0_255": meanAbsDiff(img, heroSmall),
                          "named_nodes_found": namedNodes(loaded.rootNode),
                          "geometry_signature": signature(loaded.rootNode.childNode(withName: "Rafie", recursively: true)!)]
            }
        }
        checks["scn_reload"] = reload

        // ---------------------------------------------------------------- result.json
        let files: [String: String] = [
            "scene_scn": scnURL.path,
            "hero_png": path("rafie-hero.png").path,
            "turnaround_png": path("rafie-turnaround.png").path,
            "expressions_png": path("rafie-expressions.png").path,
            "build_source_main": path("build_rafie.swift").path,
            "build_script": path("build.sh").path,
            "readme": path("README.md").path,
        ]
        var existence: [String: Bool] = [:]
        for (k, v) in files { existence[k] = fm.fileExists(atPath: v) }
        let helpers = ((try? fm.contentsOfDirectory(atPath: out.appendingPathComponent("src").path)) ?? []).sorted().map { out.appendingPathComponent("src/" + $0).path }
        let viewFiles = ((try? fm.contentsOfDirectory(atPath: viewsDir.path)) ?? []).sorted().map { viewsDir.appendingPathComponent($0).path }
        result["final_deliverables"] = files
        result["helper_sources"] = helpers
        result["intermediate_views"] = viewFiles
        result["check_files"] = ((try? fm.contentsOfDirectory(atPath: checksDir.path)) ?? []).sorted().map { checksDir.appendingPathComponent($0).path }
        result["textures"] = ((try? fm.contentsOfDirectory(atPath: mats.textureDir.path)) ?? []).sorted().map { mats.textureDir.appendingPathComponent($0).path }
        result["file_exists"] = existence
        let totalV = builder.stats.reduce(0) { $0 + (($1["vertices"] as? Int) ?? 0) }
        let totalT = builder.stats.reduce(0) { $0 + (($1["triangles"] as? Int) ?? 0) }
        result["geometry"] = ["mesh_nodes": builder.stats, "total_vertices": totalV, "total_triangles": totalT,
                              "meshing_bounds_warnings": builder.boundsWarnings]
        result["checks"] = checks
        result["palette"] = Palette.entries.map { ["key": $0.key, "name": $0.name, "hex": $0.hex, "use": $0.use] }
        result["build_seconds"] = round(Date().timeIntervalSince(t0) * 10) / 10
        writeJSON(result, path("result.json"))
        print(String(format: "Done in %.1fs", Date().timeIntervalSince(t0)))
    }

    static func writeJSON(_ obj: [String: Any], _ url: URL) {
        if let d = try? JSONSerialization.data(withJSONObject: obj, options: [.prettyPrinted, .sortedKeys]) {
            try? d.write(to: url)
            print("  wrote \(url.lastPathComponent)")
        }
    }

    /// Stable fingerprint of all mesh geometry under a node (vertex/triangle counts + coordinate sums).
    static func signature(_ root: SCNNode) -> String {
        var v = 0, t = 0
        var acc: Double = 0
        root.enumerateHierarchy { n, _ in
            guard let g = n.geometry, let src = g.sources(for: .vertex).first else { return }
            v += src.vectorCount
            t += g.elements.reduce(0) { $0 + $1.primitiveCount }
            src.data.withUnsafeBytes { raw in
                let f = raw.bindMemory(to: Float.self)
                var i = 0
                while i < f.count { acc += Double(f[i]) * Double((i % 3) + 1); i += 97 }
            }
        }
        return String(format: "v%d-t%d-%.4f", v, t, acc)
    }

    /// Angle between each eye's iris direction and the direction to the camera.
    static func gazeError(_ rafie: SCNNode, camera: V3) -> [String: Double] {
        var out: [String: Double] = [:]
        for s in ["L", "R"] {
            guard let eye = rafie.childNode(withName: "eye_" + s, recursively: true) else { continue }
            let fwd = norm(eye.simdConvertVector(V3(0, 0, 1), to: nil))
            let toCam = norm(camera - eye.simdWorldPosition)
            out["eye_" + s] = round(Double(acos(clampf(dot3(fwd, toCam), -1, 1))) * 180 / .pi * 10) / 10
        }
        return out
    }

    static func namedNodes(_ root: SCNNode) -> [String] {
        let wanted = ["Rafie", "body", "head_pivot", "head", "head_skin", "hair", "eye_L", "eye_R", "lid_upper_L", "lid_upper_R",
                      "lid_lower_L", "lid_lower_R", "brow_L", "brow_R", "mouth", "mouth_smile", "mouth_think", "mouth_oh",
                      "arm_L", "arm_R", "overshirt", "tee", "trousers", "backpack", "camera", "key_light_warm"]
        return wanted.filter { root.childNode(withName: $0, recursively: true) != nil || root.name == $0 }
    }

    static func meanAbsDiff(_ a: CGImage, _ b: CGImage) -> Double {
        let pa = PixelBuffer(a), pb = PixelBuffer(b)
        guard pa.width == pb.width && pa.height == pb.height else { return -1 }
        var s: Double = 0
        var i = 0
        while i < pa.data.count {
            if i % 4 != 3 { s += abs(Double(pa.data[i]) - Double(pb.data[i])) }
            i += 1
        }
        return round(s / Double(pa.width * pa.height * 3) * 100) / 100
    }
}

BuildRafie.main()
