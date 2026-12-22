// Materials.swift - Rafie's proposed palette, physically based materials and the small
// procedural textures (iris, studio environment) drawn with CoreGraphics.
import AppKit
import SceneKit
import ImageIO
import UniformTypeIdentifiers

struct PaletteEntry {
    let key: String
    let name: String
    let hex: String
    let use: String
}

enum Palette {
    static let entries: [PaletteEntry] = [
        PaletteEntry(key: "skin", name: "Warm Teak skin", hex: "#8F5D46", use: "face, neck, arms, hands, eyelids"),
        PaletteEntry(key: "hair", name: "Espresso hair", hex: "#221713", use: "hair"),
        PaletteEntry(key: "brow", name: "Dark Roast brows", hex: "#1C120E", use: "eyebrows"),
        PaletteEntry(key: "lash", name: "Ink lash line", hex: "#140D0A", use: "upper lash line"),
        PaletteEntry(key: "iris", name: "Deep Cocoa iris", hex: "#3A2214", use: "iris base (texture)"),
        PaletteEntry(key: "sclera", name: "Soft Ivory sclera", hex: "#EFEAE3", use: "eye whites"),
        PaletteEntry(key: "cobalt", name: "Cobalt overshirt", hex: "#1F45D6", use: "short-sleeve overshirt"),
        PaletteEntry(key: "tee", name: "Oat Cream tee", hex: "#F3EBDC", use: "t-shirt"),
        PaletteEntry(key: "saffron", name: "Saffron accent", hex: "#F5A10A", use: "backpack, straps, sneaker heel tab and stripe"),
        PaletteEntry(key: "trousers", name: "Midnight Navy chinos", hex: "#262B3A", use: "trousers, backpack base panel"),
        PaletteEntry(key: "sneaker", name: "Cream sneaker upper", hex: "#F0E4CB", use: "sneaker upper"),
        PaletteEntry(key: "sole", name: "Chalk sole", hex: "#FAF7F0", use: "sneaker sole, socks, laces"),
        PaletteEntry(key: "mouth", name: "Mouth interior", hex: "#5B1E22", use: "open mouth"),
        PaletteEntry(key: "tongue", name: "Tongue", hex: "#C1585F", use: "tongue"),
        PaletteEntry(key: "teeth", name: "Teeth", hex: "#FBF7EF", use: "teeth"),
        PaletteEntry(key: "backdrop", name: "Dusk Lilac backdrop", hex: "#B9A6DD", use: "studio cyclorama (not part of the character)"),
    ]
    static func hex(_ key: String) -> String { entries.first { $0.key == key }!.hex }
}

func colorFromHex(_ hex: String, alpha: CGFloat = 1) -> NSColor {
    var s = hex
    if s.hasPrefix("#") { s.removeFirst() }
    let v = UInt32(s, radix: 16) ?? 0
    let r = CGFloat((v >> 16) & 0xFF) / 255, g = CGFloat((v >> 8) & 0xFF) / 255, b = CGFloat(v & 0xFF) / 255
    return NSColor(srgbRed: r, green: g, blue: b, alpha: alpha)
}

final class Materials {
    let textureDir: URL
    var cache: [String: SCNMaterial] = [:]

    init(textureDir: URL) {
        self.textureDir = textureDir
        try? FileManager.default.createDirectory(at: textureDir, withIntermediateDirectories: true)
    }

    func pbr(_ name: String, _ hex: String, roughness: CGFloat, metalness: CGFloat = 0,
             clearCoat: CGFloat = 0, clearCoatRoughness: CGFloat = 0.3) -> SCNMaterial {
        if let m = cache[name] { return m }
        let m = SCNMaterial()
        m.name = name
        m.lightingModel = .physicallyBased
        m.diffuse.contents = colorFromHex(hex)
        m.roughness.contents = NSNumber(value: Double(roughness))
        m.metalness.contents = NSNumber(value: Double(metalness))
        if clearCoat > 0 {
            m.clearCoat.contents = NSNumber(value: Double(clearCoat))
            m.clearCoatRoughness.contents = NSNumber(value: Double(clearCoatRoughness))
        }
        m.isDoubleSided = false
        cache[name] = m
        return m
    }

    // Character materials
    var skin: SCNMaterial {
        let m = pbr("skin", Palette.hex("skin"), roughness: 0.52, clearCoat: 0.08, clearCoatRoughness: 0.45)
        return m
    }
    var hair: SCNMaterial { pbr("hair", Palette.hex("hair"), roughness: 0.42, clearCoat: 0.15, clearCoatRoughness: 0.35) }
    var brow: SCNMaterial { pbr("brow", Palette.hex("brow"), roughness: 0.6) }
    var lash: SCNMaterial { pbr("lash", Palette.hex("lash"), roughness: 0.5) }
    var sclera: SCNMaterial { pbr("sclera", Palette.hex("sclera"), roughness: 0.22, clearCoat: 0.6, clearCoatRoughness: 0.05) }
    var cobalt: SCNMaterial { pbr("cobalt", Palette.hex("cobalt"), roughness: 0.78) }
    var tee: SCNMaterial { pbr("tee", Palette.hex("tee"), roughness: 0.85) }
    var saffron: SCNMaterial { pbr("saffron", Palette.hex("saffron"), roughness: 0.62) }
    var trousers: SCNMaterial { pbr("trousers", Palette.hex("trousers"), roughness: 0.82) }
    var sneaker: SCNMaterial { pbr("sneaker", Palette.hex("sneaker"), roughness: 0.6) }
    var sole: SCNMaterial { pbr("sole", Palette.hex("sole"), roughness: 0.55) }
    var mouth: SCNMaterial { pbr("mouth", Palette.hex("mouth"), roughness: 0.6) }
    var tongue: SCNMaterial { pbr("tongue", Palette.hex("tongue"), roughness: 0.45) }
    var teeth: SCNMaterial { pbr("teeth", Palette.hex("teeth"), roughness: 0.3) }
    var backdrop: SCNMaterial { pbr("backdrop", Palette.hex("backdrop"), roughness: 0.95) }

    var iris: SCNMaterial {
        if let m = cache["iris"] { return m }
        let url = textureDir.appendingPathComponent("iris.png")
        Materials.writePNG(Materials.drawIris(size: 512), to: url)
        let m = SCNMaterial()
        m.name = "iris"
        m.lightingModel = .physicallyBased
        m.diffuse.contents = url
        m.roughness.contents = NSNumber(value: 0.12)
        m.metalness.contents = NSNumber(value: 0.0)
        m.clearCoat.contents = NSNumber(value: 1.0)
        m.clearCoatRoughness.contents = NSNumber(value: 0.03)
        // painted catchlights should stay bright under any light
        m.emission.contents = url
        m.emission.intensity = 0.0
        cache["iris"] = m
        return m
    }

    var contactShadow: SCNMaterial {
        if let m = cache["contact_shadow"] { return m }
        let url = textureDir.appendingPathComponent("contact_shadow.png")
        Materials.writePNG(Materials.drawContactShadow(size: 512), to: url)
        let m = SCNMaterial()
        m.name = "contact_shadow"
        m.lightingModel = .constant
        m.diffuse.contents = url
        m.blendMode = .alpha
        m.writesToDepthBuffer = false
        m.isDoubleSided = false
        cache["contact_shadow"] = m
        return m
    }

    var catchlight: SCNMaterial {
        if let m = cache["catchlight"] { return m }
        let m = SCNMaterial()
        m.name = "catchlight"
        m.lightingModel = .constant
        m.diffuse.contents = NSColor(white: 1.0, alpha: 1)
        cache["catchlight"] = m
        return m
    }

    // MARK: - Procedural textures

    static func drawIris(size: Int) -> CGImage {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        let S = CGFloat(size), c = CGPoint(x: S / 2, y: S / 2)
        // sclera-matching ring outside the iris disc
        ctx.setFillColor(colorFromHex(Palette.hex("sclera")).cgColor)
        ctx.fill(CGRect(x: 0, y: 0, width: S, height: S))
        let R = S * 0.5
        // iris radial gradient: warm lighter centre ring to deep edge
        let grad = CGGradient(colorsSpace: cs, colors: [
            colorFromHex("#7A4628").cgColor,
            colorFromHex("#5A321D").cgColor,
            colorFromHex("#3A2214").cgColor,
            colorFromHex("#1B100A").cgColor,
        ] as CFArray, locations: [0.30, 0.55, 0.82, 1.0])!
        ctx.saveGState()
        ctx.addEllipse(in: CGRect(x: c.x - R, y: c.y - R, width: 2 * R, height: 2 * R))
        ctx.clip()
        ctx.drawRadialGradient(grad, startCenter: c, startRadius: 0, endCenter: c, endRadius: R, options: [])
        // warm lower glow (light passing through the iris)
        let glow = CGGradient(colorsSpace: cs, colors: [
            colorFromHex("#B0703C", alpha: 0.75).cgColor,
            colorFromHex("#B0703C", alpha: 0.0).cgColor,
        ] as CFArray, locations: [0, 1])!
        let gc = CGPoint(x: c.x, y: c.y - R * 0.45)
        ctx.drawRadialGradient(glow, startCenter: gc, startRadius: 0, endCenter: gc, endRadius: R * 0.55, options: [])
        // fine radial striations
        ctx.setStrokeColor(colorFromHex("#24140C", alpha: 0.35).cgColor)
        ctx.setLineWidth(S * 0.006)
        for i in 0..<48 {
            let a = CGFloat(i) / 48 * 2 * .pi
            ctx.move(to: CGPoint(x: c.x + cos(a) * R * 0.42, y: c.y + sin(a) * R * 0.42))
            ctx.addLine(to: CGPoint(x: c.x + cos(a) * R * 0.92, y: c.y + sin(a) * R * 0.92))
        }
        ctx.strokePath()
        ctx.restoreGState()
        // pupil
        let pr = R * 0.40
        ctx.setFillColor(colorFromHex("#070404").cgColor)
        ctx.fillEllipse(in: CGRect(x: c.x - pr, y: c.y - pr, width: 2 * pr, height: 2 * pr))
        // painted catchlights (upper left large, lower right small)
        ctx.setFillColor(NSColor(white: 1, alpha: 0.95).cgColor)
        let k1 = CGPoint(x: c.x - R * 0.30, y: c.y + R * 0.32)
        ctx.fillEllipse(in: CGRect(x: k1.x - R * 0.17, y: k1.y - R * 0.15, width: R * 0.34, height: R * 0.30))
        let k2 = CGPoint(x: c.x + R * 0.30, y: c.y - R * 0.30)
        ctx.setFillColor(NSColor(white: 1, alpha: 0.7).cgColor)
        ctx.fillEllipse(in: CGRect(x: k2.x - R * 0.07, y: k2.y - R * 0.07, width: R * 0.14, height: R * 0.14))
        return ctx.makeImage()!
    }

    /// Soft elliptical contact shadow (dark lilac, alpha falls off to zero at the edge).
    static func drawContactShadow(size: Int) -> CGImage {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        let c = CGPoint(x: CGFloat(size) / 2, y: CGFloat(size) / 2)
        let g = CGGradient(colorsSpace: cs, colors: [
            colorFromHex("#2A1C38", alpha: 0.55).cgColor,
            colorFromHex("#2A1C38", alpha: 0.30).cgColor,
            colorFromHex("#2A1C38", alpha: 0.0).cgColor,
        ] as CFArray, locations: [0.0, 0.45, 1.0])!
        ctx.drawRadialGradient(g, startCenter: c, startRadius: 0, endCenter: c, endRadius: CGFloat(size) / 2, options: [])
        return ctx.makeImage()!
    }

    /// Equirectangular studio environment for soft image-based ambient light.
    static func drawEnvironment(width: Int, height: Int) -> CGImage {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        let grad = CGGradient(colorsSpace: cs, colors: [
            colorFromHex("#5E4F5E").cgColor,   // bottom (floor bounce)
            colorFromHex("#B9A9CF").cgColor,   // horizon lilac
            colorFromHex("#F3E6D6").cgColor,   // upper warm
            colorFromHex("#FFF6EA").cgColor,   // zenith
        ] as CFArray, locations: [0.0, 0.47, 0.7, 1.0])!
        ctx.drawLinearGradient(grad, start: CGPoint(x: 0, y: 0), end: CGPoint(x: 0, y: CGFloat(height)), options: [])
        // a soft large warm "softbox" on the key side and a cool one on the fill side
        func softbox(_ x: CGFloat, _ y: CGFloat, _ r: CGFloat, _ hex: String, _ a: CGFloat) {
            let g = CGGradient(colorsSpace: cs, colors: [colorFromHex(hex, alpha: a).cgColor, colorFromHex(hex, alpha: 0).cgColor] as CFArray, locations: [0, 1])!
            let p = CGPoint(x: x * CGFloat(width), y: y * CGFloat(height))
            ctx.drawRadialGradient(g, startCenter: p, startRadius: 0, endCenter: p, endRadius: r * CGFloat(height), options: [])
        }
        softbox(0.40, 0.72, 0.30, "#FFE2C2", 0.9)
        softbox(0.68, 0.62, 0.25, "#CCD8FF", 0.6)
        return ctx.makeImage()!
    }

    @discardableResult
    static func writePNG(_ image: CGImage, to url: URL) -> Bool {
        guard let dest = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil) else { return false }
        CGImageDestinationAddImage(dest, image, nil)
        return CGImageDestinationFinalize(dest)
    }
}
