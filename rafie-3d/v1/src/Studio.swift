// Studio.swift - studio character-study setup: seamless cyclorama, warm key + cool fill +
// rim lights rigged together with the camera, offscreen Metal rendering via SCNRenderer,
// contact-sheet compositing and pixel-level render validation.
import AppKit
import SceneKit
import Metal
import simd

final class Studio {
    let scene = SCNScene()
    let rig = SCNNode()
    let cameraNode = SCNNode()
    let backdrop: SCNNode
    let renderer: SCNRenderer
    let deviceName: String
    var keyLight = SCNNode()

    init(materials M: Materials) {
        guard let device = MTLCreateSystemDefaultDevice() else { fatalError("No Metal device available") }
        deviceName = device.name
        renderer = SCNRenderer(device: device, options: nil)
        renderer.scene = scene

        scene.background.contents = colorFromHex(Palette.hex("backdrop"))
        let envURL = M.textureDir.appendingPathComponent("studio_environment.png")
        Materials.writePNG(Materials.drawEnvironment(width: 1024, height: 512), to: envURL)
        scene.lightingEnvironment.contents = envURL
        scene.lightingEnvironment.intensity = 0.75

        rig.name = "studio_rig"
        scene.rootNode.addChildNode(rig)

        // seamless backdrop
        var cyc = Studio.cyclorama()
        Mesher.orientToNormals(&cyc)
        let g = Mesher.geometry(cyc)
        g.name = "cyclorama_geometry"
        g.materials = [M.backdrop]
        backdrop = SCNNode(geometry: g)
        backdrop.name = "backdrop_cyclorama"
        backdrop.castsShadow = false
        rig.addChildNode(backdrop)

        // camera
        let cam = SCNCamera()
        cam.name = "hero_camera"
        cam.zNear = 0.3
        cam.zFar = 120
        cam.fieldOfView = 24
        cam.wantsHDR = true
        cam.exposureOffset = -0.3
        cam.wantsExposureAdaptation = false
        cam.bloomIntensity = 0
        cam.vignettingIntensity = 0.45
        cam.vignettingPower = 1.0
        cam.saturation = 1.08
        cam.contrast = 0.03
        cam.screenSpaceAmbientOcclusionIntensity = 0.55
        cam.screenSpaceAmbientOcclusionRadius = 0.12
        cam.screenSpaceAmbientOcclusionBias = 0.02
        cam.screenSpaceAmbientOcclusionDepthThreshold = 0.25
        cam.screenSpaceAmbientOcclusionNormalThreshold = 0.3
        cameraNode.camera = cam
        cameraNode.name = "camera"
        rig.addChildNode(cameraNode)

        // lights (positions in rig space; the rig turns with the camera)
        keyLight = Studio.directional("key_light_warm", hex: "#FFE3C9", intensity: 1500, from: V3(-6.5, 9.5, 7.5), to: V3(0, 1.9, 0), shadow: true)
        rig.addChildNode(keyLight)
        rig.addChildNode(Studio.directional("fill_light_cool", hex: "#CBD6FF", intensity: 420, from: V3(7, 3.2, 6), to: V3(0, 2.0, 0), shadow: false))
        rig.addChildNode(Studio.directional("rim_light_left", hex: "#FFF0DE", intensity: 1300, from: V3(-6, 7, -7), to: V3(0, 2.4, 0), shadow: false))
        rig.addChildNode(Studio.directional("rim_light_right", hex: "#FFD7B5", intensity: 850, from: V3(6.5, 6, -6), to: V3(0, 2.4, 0), shadow: false))
    }

    static func directional(_ name: String, hex: String, intensity: CGFloat, from: V3, to: V3, shadow: Bool) -> SCNNode {
        let l = SCNLight()
        l.name = name
        l.type = .directional
        l.color = colorFromHex(hex)
        l.intensity = intensity
        if shadow {
            l.castsShadow = true
            l.shadowMode = .forward
            l.shadowSampleCount = 24
            l.shadowRadius = 5.0
            l.shadowMapSize = CGSize(width: 4096, height: 4096)
            l.shadowColor = NSColor(srgbRed: 0.22, green: 0.14, blue: 0.30, alpha: 0.62)
            l.automaticallyAdjustsShadowProjection = false
            l.orthographicScale = 4.2
            l.zNear = 1
            l.zFar = 60
            l.shadowBias = 1.2
        }
        let n = SCNNode()
        n.name = name
        n.light = l
        let dir = norm(from - to)
        n.simdPosition = to + dir * 22
        n.simdLook(at: to, up: V3(0, 1, 0), localFront: V3(0, 0, -1))
        return n
    }

    /// Floor-to-wall seamless sweep, wall facing +z.
    static func cyclorama() -> Mesh {
        let wallZ: Float = -7, R: Float = 5, H: Float = 30, front: Float = 22, halfW: Float = 30
        let zc = wallZ + R
        let floorLen = front - zc
        let arcLen = Float.pi / 2 * R
        let wallLen = H - R
        let total = floorLen + arcLen + wallLen
        return Mesher.grid(nu: 12, nv: 160) { u, v in
            let x = mixf(-halfW, halfW, u)
            let s = v * total
            var y: Float, z: Float, n: V3
            if s < floorLen {
                z = front - s; y = 0; n = V3(0, 1, 0)
            } else if s < floorLen + arcLen {
                let phi = -Float.pi / 2 - (s - floorLen) / R
                z = zc + R * cos(phi); y = R + R * sin(phi)
                n = V3(0, -sin(phi), -cos(phi))
            } else {
                z = wallZ; y = R + (s - floorLen - arcLen); n = V3(0, 0, 1)
            }
            return (V3(x, y, z), n, V2(u, v))
        }
    }

    /// Place the camera rig: azimuth turns camera, lights and backdrop together around the character.
    func setView(azimuth: Float, distance: Float, cameraHeight: Float, target: V3, fov: CGFloat) {
        rig.simdOrientation = simd_quatf(angle: azimuth, axis: V3(0, 1, 0))
        cameraNode.camera?.fieldOfView = fov
        // camera position in rig space, looking at target (target given in world space)
        let tLocal = rig.simdConvertPosition(target, from: nil)
        cameraNode.simdPosition = V3(tLocal.x, cameraHeight, tLocal.z + distance)
        cameraNode.simdLook(at: target, up: V3(0, 1, 0), localFront: V3(0, 0, -1))
    }

    var cameraWorldPosition: V3 { cameraNode.simdWorldPosition }

    // MARK: rendering

    func render(width: Int, height: Int, supersample: Int = 2) -> CGImage {
        renderer.pointOfView = cameraNode
        let big = renderer.snapshot(atTime: 0, with: CGSize(width: width * supersample, height: height * supersample),
                                    antialiasingMode: .multisampling4X)
        var rect = CGRect(x: 0, y: 0, width: width * supersample, height: height * supersample)
        let cg = big.cgImage(forProposedRect: &rect, context: nil, hints: nil)!
        return Studio.resample(cg, width: width, height: height)
    }

    /// Coverage pass: backdrop hidden, transparent background, post effects off.
    func renderMask(width: Int, height: Int) -> CGImage {
        let cam = cameraNode.camera!
        let saved = (scene.background.contents, cam.vignettingIntensity, cam.screenSpaceAmbientOcclusionIntensity)
        backdrop.isHidden = true
        scene.background.contents = NSColor.clear
        cam.vignettingIntensity = 0
        cam.screenSpaceAmbientOcclusionIntensity = 0
        let img = render(width: width, height: height, supersample: 1)
        backdrop.isHidden = false
        scene.background.contents = saved.0
        cam.vignettingIntensity = saved.1
        cam.screenSpaceAmbientOcclusionIntensity = saved.2
        return img
    }

    static func resample(_ img: CGImage, width: Int, height: Int) -> CGImage {
        if img.width == width && img.height == height { return img }
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        ctx.interpolationQuality = .high
        ctx.draw(img, in: CGRect(x: 0, y: 0, width: width, height: height))
        return ctx.makeImage()!
    }

    func project(_ world: V3) -> V3 {
        renderer.pointOfView = cameraNode
        let p = renderer.projectPoint(SCNVector3(world.x, world.y, world.z))
        return V3(Float(p.x), Float(p.y), Float(p.z))
    }
}

// MARK: - Pixel analysis

struct PixelBuffer {
    let width: Int, height: Int
    var data: [UInt8]
    init(_ img: CGImage) {
        width = img.width; height = img.height
        data = [UInt8](repeating: 0, count: width * height * 4)
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        data.withUnsafeMutableBytes { buf in
            let ctx = CGContext(data: buf.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
                                space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
            ctx.draw(img, in: CGRect(x: 0, y: 0, width: width, height: height))
        }
    }
    /// (r, g, b, a) at x, y with y measured from the top.
    func px(_ x: Int, _ y: Int) -> (Int, Int, Int, Int) {
        let i = (y * width + x) * 4
        return (Int(data[i]), Int(data[i + 1]), Int(data[i + 2]), Int(data[i + 3]))
    }
}

enum Validate {
    static func imageStats(_ img: CGImage) -> [String: Any] {
        let pb = PixelBuffer(img)
        var sum: Double = 0, sum2: Double = 0
        var colors = Set<Int>()
        let n = pb.width * pb.height
        var i = 0
        while i < n {
            let r = Double(pb.data[i * 4]), g = Double(pb.data[i * 4 + 1]), b = Double(pb.data[i * 4 + 2])
            let l = 0.2126 * r + 0.7152 * g + 0.0722 * b
            sum += l; sum2 += l * l
            if i % 7 == 0 { colors.insert((Int(r) >> 2) << 12 | (Int(g) >> 2) << 6 | (Int(b) >> 2)) }
            i += 1
        }
        let mean = sum / Double(n)
        let sd = sqrt(max(sum2 / Double(n) - mean * mean, 0))
        return ["width": pb.width, "height": pb.height, "mean_luminance": round(mean * 10) / 10,
                "luminance_stddev": round(sd * 10) / 10, "distinct_colors_sampled": colors.count,
                "nonblank": sd > 8 && colors.count > 200]
    }

    /// Coverage from the alpha channel of a mask render (character only).
    static func coverage(_ mask: CGImage, beauty: CGImage?) -> [String: Any] {
        let pb = PixelBuffer(mask)
        var minX = pb.width, minY = pb.height, maxX = -1, maxY = -1, count = 0
        for y in 0..<pb.height {
            for x in 0..<pb.width where pb.data[(y * pb.width + x) * 4 + 3] > 10 {
                count += 1
                minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y)
            }
        }
        var out: [String: Any] = ["covered_pixels": count,
                                  "coverage_fraction": round(Double(count) / Double(pb.width * pb.height) * 10000) / 10000]
        if count > 0 {
            let margins = ["left": minX, "right": pb.width - 1 - maxX, "top": minY, "bottom": pb.height - 1 - maxY]
            out["character_bbox_px"] = ["x0": minX, "y0": minY, "x1": maxX, "y1": maxY]
            out["margins_px"] = margins
            out["all_shapes_within_frame"] = margins.values.allSatisfy { $0 >= 4 }
        } else {
            out["all_shapes_within_frame"] = false
        }
        if let beauty = beauty, count > 0 {
            let bb = PixelBuffer(beauty)
            var clipped = 0, total = 0
            for y in 0..<min(pb.height, bb.height) {
                for x in 0..<min(pb.width, bb.width) where pb.data[(y * pb.width + x) * 4 + 3] > 200 {
                    let p = bb.px(x, y)
                    total += 1
                    if p.0 >= 250 && p.1 >= 250 && p.2 >= 250 { clipped += 1 }
                }
            }
            out["character_pixels_clipped_white_fraction"] = total > 0 ? round(Double(clipped) / Double(total) * 100000) / 100000 : 0
        }
        return out
    }

    static func hsv(_ r: Int, _ g: Int, _ b: Int) -> (Double, Double, Double) {
        let R = Double(r) / 255, G = Double(g) / 255, B = Double(b) / 255
        let mx = max(R, G, B), mn = min(R, G, B), d = mx - mn
        var h = 0.0
        if d > 0 {
            if mx == R { h = 60 * ((G - B) / d).truncatingRemainder(dividingBy: 6) }
            else if mx == G { h = 60 * ((B - R) / d + 2) }
            else { h = 60 * ((R - G) / d + 4) }
        }
        if h < 0 { h += 360 }
        return (h, mx > 0 ? d / mx : 0, mx)
    }

    /// Average colour in a small window around a projected point (screen coords, y from top).
    static func sample(_ img: CGImage, x: Int, y: Int, radius: Int = 4) -> [String: Any] {
        let pb = PixelBuffer(img)
        var r = 0, g = 0, b = 0, n = 0
        for yy in max(0, y - radius)...min(pb.height - 1, y + radius) {
            for xx in max(0, x - radius)...min(pb.width - 1, x + radius) {
                let p = pb.px(xx, yy); r += p.0; g += p.1; b += p.2; n += 1
            }
        }
        r /= max(n, 1); g /= max(n, 1); b /= max(n, 1)
        let (h, s, v) = hsv(r, g, b)
        return ["x": x, "y": y, "rgb": [r, g, b], "hex": String(format: "#%02X%02X%02X", r, g, b),
                "hue_deg": round(h * 10) / 10, "saturation": round(s * 1000) / 1000, "value": round(v * 1000) / 1000]
    }
}

// MARK: - Contact sheets

enum Sheet {
    static func text(_ s: String, ctx: CGContext, centerX: CGFloat, y: CGFloat, size: CGFloat, weight: NSFont.Weight, color: NSColor) {
        let g = NSGraphicsContext(cgContext: ctx, flipped: false)
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = g
        let attrs: [NSAttributedString.Key: Any] = [.font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color]
        let str = NSAttributedString(string: s, attributes: attrs)
        let sz = str.size()
        str.draw(at: CGPoint(x: centerX - sz.width / 2, y: y))
        NSGraphicsContext.restoreGraphicsState()
    }

    /// Lay panels out in a row with a title and per-panel captions.
    static func row(_ panels: [CGImage], captions: [String], title: String, subtitle: String) -> CGImage {
        let pad = 28, header = 120, footer = 70
        let pw = panels[0].width, ph = panels[0].height
        let W = pad + panels.count * (pw + pad)
        let H = header + ph + footer
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        ctx.setFillColor(colorFromHex("#F6F2EC").cgColor)
        ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))
        for (i, p) in panels.enumerated() {
            let x = pad + i * (pw + pad)
            let rect = CGRect(x: x, y: footer, width: pw, height: ph)
            ctx.saveGState()
            let path = CGPath(roundedRect: rect, cornerWidth: 18, cornerHeight: 18, transform: nil)
            ctx.addPath(path); ctx.clip()
            ctx.draw(p, in: rect)
            ctx.restoreGState()
            text(captions[i], ctx: ctx, centerX: CGFloat(x + pw / 2), y: 22, size: 30, weight: .semibold, color: colorFromHex("#2B2533"))
        }
        text(title, ctx: ctx, centerX: CGFloat(W / 2), y: CGFloat(H - 62), size: 40, weight: .bold, color: colorFromHex("#1F45D6"))
        text(subtitle, ctx: ctx, centerX: CGFloat(W / 2), y: CGFloat(H - 104), size: 24, weight: .regular, color: colorFromHex("#5A5266"))
        return ctx.makeImage()!
    }
}
