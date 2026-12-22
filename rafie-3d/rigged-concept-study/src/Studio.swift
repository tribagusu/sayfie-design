// Studio.swift - lights, camera rig, backdrop and offscreen SceneKit/Metal rendering.
import AppKit
import SceneKit
import Metal
import simd

struct ViewSpec {
    var name: String
    var azimuth: Float      // rig rotation about +y (0 = camera on +z looking at the character's front)
    var distance: Float
    var height: Float
    var target: V3
    var fov: CGFloat
}

final class Studio {
    let scene = SCNScene()
    let rig = SCNNode()
    let cameraNode = SCNNode()
    var backdrop = SCNNode()
    let renderer: SCNRenderer
    let deviceName: String
    var cameras: [String: SCNNode] = [:]

    init(envURL: URL) {
        guard let device = MTLCreateSystemDefaultDevice() else { fatalError("No Metal device") }
        deviceName = device.name
        renderer = SCNRenderer(device: device, options: nil)
        renderer.scene = scene
        scene.background.contents = nsColor(Pal.cobalt)
        Studio.writeEnvironment(to: envURL)
        scene.lightingEnvironment.contents = envURL
        scene.lightingEnvironment.intensity = 0.7

        rig.name = "studio_rig"
        scene.rootNode.addChildNode(rig)

        var cyc = Studio.cyclorama()
        Mesher.orientToNormals(&cyc)
        let g = Mesher.geometry(cyc)
        g.name = "cyclorama_geometry"
        let bm = SCNMaterial()
        bm.name = "backdrop_cobalt_teal"
        bm.lightingModel = .lambert
        bm.diffuse.contents = nsColor("#1B55C9")
        bm.emission.contents = nsColor("#071A4A")
        g.materials = [bm]
        backdrop = SCNNode(geometry: g)
        backdrop.name = "backdrop_cyclorama"
        backdrop.castsShadow = false
        rig.addChildNode(backdrop)

        let cam = SCNCamera()
        cam.zNear = 0.3; cam.zFar = 120
        cam.wantsHDR = true
        cam.exposureOffset = -0.45
        cam.wantsExposureAdaptation = false
        cam.saturation = 1.02
        cam.contrast = 0.06
        cam.vignettingIntensity = 0.35
        cam.vignettingPower = 1.0
        cam.screenSpaceAmbientOcclusionIntensity = 0.7
        cam.screenSpaceAmbientOcclusionRadius = 0.10
        cam.screenSpaceAmbientOcclusionBias = 0.02
        cam.screenSpaceAmbientOcclusionDepthThreshold = 0.2
        cam.screenSpaceAmbientOcclusionNormalThreshold = 0.3
        cameraNode.camera = cam
        cameraNode.name = "render_camera"
        rig.addChildNode(cameraNode)

        // key (warm), fill (cool teal), two rims (saffron-warm + cool blue)
        rig.addChildNode(Studio.directional("key_light_warm", hex: "#FFE4C8", intensity: 1250, from: V3(-5.5, 8.5, 8.0), to: V3(0, 2, 0), shadow: true))
        rig.addChildNode(Studio.directional("fill_light_teal", hex: "#9FD8E6", intensity: 520, from: V3(7, 3.0, 6), to: V3(0, 2, 0), shadow: false))
        rig.addChildNode(Studio.directional("rim_light_saffron", hex: "#FFC262", intensity: 900, from: V3(-6.5, 6, -7), to: V3(0, 2.4, 0), shadow: false))
        rig.addChildNode(Studio.directional("rim_light_cool", hex: "#8FB4FF", intensity: 800, from: V3(6.5, 6, -6), to: V3(0, 2.4, 0), shadow: false))
    }

    static func directional(_ name: String, hex: String, intensity: CGFloat, from: V3, to: V3, shadow: Bool) -> SCNNode {
        let l = SCNLight()
        l.name = name
        l.type = .directional
        l.color = nsColor(hex)
        l.intensity = intensity
        if shadow {
            l.castsShadow = true
            l.shadowMode = .forward
            l.shadowSampleCount = 16
            l.shadowRadius = 6
            l.shadowMapSize = CGSize(width: 4096, height: 4096)
            l.shadowColor = NSColor(srgbRed: 0.02, green: 0.07, blue: 0.20, alpha: 0.55)
            l.automaticallyAdjustsShadowProjection = false
            l.orthographicScale = 4.4
            l.zNear = 1; l.zFar = 60
            l.shadowBias = 1.5
        }
        let n = SCNNode(); n.name = name; n.light = l
        let dir = norm(from - to)
        n.simdPosition = to + dir * 22
        n.simdLook(at: to, up: V3(0, 1, 0), localFront: V3(0, 0, -1))
        return n
    }

    static func cyclorama() -> Mesh {
        let wallZ: Float = -7, R: Float = 5, H: Float = 30, front: Float = 22, halfW: Float = 30
        let zc = wallZ + R
        let floorLen = front - zc
        let arcLen = Float.pi / 2 * R
        let total = floorLen + arcLen + (H - R)
        return Mesher.grid(nu: 12, nv: 160) { u, v in
            let x = mixf(-halfW, halfW, u)
            let s = v * total
            var y: Float, z: Float, n: V3
            if s < floorLen { z = front - s; y = 0; n = V3(0, 1, 0) }
            else if s < floorLen + arcLen {
                let phi = -Float.pi / 2 - (s - floorLen) / R
                z = zc + R * cos(phi); y = R + R * sin(phi); n = V3(0, -sin(phi), -cos(phi))
            } else { z = wallZ; y = R + (s - floorLen - arcLen); n = V3(0, 0, 1) }
            return (V3(x, y, z), n, V2(u, v))
        }
    }

    static func writeEnvironment(to url: URL) {
        let w = 1024, h = 512
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        let grad = CGGradient(colorsSpace: cs, colors: [nsColor("#0B3A6A").cgColor, nsColor("#2D6FB5").cgColor,
                                                       nsColor("#CFE3F2").cgColor, nsColor("#FFF3E2").cgColor] as CFArray,
                              locations: [0, 0.45, 0.72, 1])!
        ctx.drawLinearGradient(grad, start: .zero, end: CGPoint(x: 0, y: CGFloat(h)), options: [])
        func soft(_ x: CGFloat, _ y: CGFloat, _ r: CGFloat, _ hex: String, _ a: CGFloat) {
            let g = CGGradient(colorsSpace: cs, colors: [nsColor(hex, a).cgColor, nsColor(hex, 0).cgColor] as CFArray, locations: [0, 1])!
            let p = CGPoint(x: x * CGFloat(w), y: y * CGFloat(h))
            ctx.drawRadialGradient(g, startCenter: p, startRadius: 0, endCenter: p, endRadius: r * CGFloat(h), options: [])
        }
        soft(0.40, 0.72, 0.30, "#FFE2C2", 0.9)
        soft(0.70, 0.60, 0.25, "#B4E3EE", 0.6)
        soft(0.05, 0.55, 0.20, "#F6A91E", 0.35)
        let img = ctx.makeImage()!
        let d = CGImageDestinationCreateWithURL(url as CFURL, "public.png" as CFString, 1, nil)!
        CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
    }

    func addCamera(_ v: ViewSpec) {
        let cam = SCNCamera()
        cam.name = "cam_" + v.name
        cam.fieldOfView = v.fov
        cam.zNear = 0.3; cam.zFar = 120
        let n = SCNNode(); n.name = "cam_" + v.name; n.camera = cam
        n.simdPosition = V3(v.target.x, v.height, v.target.z + v.distance)
        n.simdLook(at: v.target, up: V3(0, 1, 0), localFront: V3(0, 0, -1))
        n.setValue(NSNumber(value: v.azimuth), forKey: "rigAzimuth")
        rig.addChildNode(n)
        cameras[v.name] = n
    }

    func apply(_ v: ViewSpec) {
        rig.simdOrientation = simd_quatf(angle: v.azimuth, axis: V3(0, 1, 0))
        cameraNode.camera?.fieldOfView = v.fov
        cameraNode.simdPosition = V3(v.target.x, v.height, v.target.z + v.distance)
        cameraNode.simdLook(at: v.target, up: V3(0, 1, 0), localFront: V3(0, 0, -1))
    }

    /// transparentBackground: backdrop hidden, alpha PNG (used for the character sheet)
    func render(_ v: ViewSpec, width: Int, height: Int, ss: Int = 2, transparent: Bool = false) -> CGImage {
        apply(v)
        let savedBG = scene.background.contents
        let cam = cameraNode.camera!
        let savedVig = cam.vignettingIntensity
        if transparent { backdrop.isHidden = true; scene.background.contents = NSColor.clear; cam.vignettingIntensity = 0 }
        renderer.pointOfView = cameraNode
        let big = renderer.snapshot(atTime: 0, with: CGSize(width: width * ss, height: height * ss), antialiasingMode: .multisampling4X)
        var rect = CGRect(x: 0, y: 0, width: width * ss, height: height * ss)
        let cg = big.cgImage(forProposedRect: &rect, context: nil, hints: nil)!
        if transparent { backdrop.isHidden = false; scene.background.contents = savedBG; cam.vignettingIntensity = savedVig }
        return Studio.resample(cg, width: width, height: height)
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
}

func writePNG(_ image: CGImage, to url: URL) {
    let d = CGImageDestinationCreateWithURL(url as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(d, image, nil)
    CGImageDestinationFinalize(d)
}
