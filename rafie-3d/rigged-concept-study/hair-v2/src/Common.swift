// Common.swift - palette, PBR materials and small field helpers for the Claude version of Rafie.
import AppKit
import SceneKit
import simd

enum Pal {
    static let skin = "#E19A6C"
    static let lips = "#B8624F"
    static let hair = "#241A14"
    static let brow = "#1E1611"
    static let hoodie = "#9C9EA3"
    static let hoodieCord = "#B9BBBE"
    static let shorts = "#16181D"
    static let glasses = "#1A1D24"
    static let backpack = "#2C323B"
    static let backpackTrim = "#1B1F26"
    static let sandalSole = "#1D2026"
    static let sandalStrap = "#30363F"
    static let iris = "#6B3A19"
    static let irisRim = "#2A1608"
    // background family: navy / cobalt / teal with saffron accent
    static let navy = "#0A1F52"
    static let cobalt = "#1747B8"
    static let teal = "#0E8FA0"
    static let saffron = "#F6A91E"
    static let cream = "#FFF4DC"
}

func nsColor(_ hex: String, _ a: CGFloat = 1) -> NSColor {
    var s = hex; if s.hasPrefix("#") { s.removeFirst() }
    let v = UInt32(s, radix: 16) ?? 0
    return NSColor(srgbRed: CGFloat((v >> 16) & 255) / 255, green: CGFloat((v >> 8) & 255) / 255,
                   blue: CGFloat(v & 255) / 255, alpha: a)
}

func pbr(_ name: String, _ hex: String, rough: CGFloat, metal: CGFloat = 0) -> SCNMaterial {
    let m = SCNMaterial()
    m.name = name
    m.lightingModel = .physicallyBased
    m.diffuse.contents = nsColor(hex)
    m.roughness.contents = rough
    m.metalness.contents = metal
    m.isDoubleSided = false
    return m
}

enum Mats {
    static func skin() -> SCNMaterial {
        let m = pbr("skin", Pal.skin, rough: 0.52)
        // Surface paint driven by the REST-POSE face coordinates stored in the uv set (x, y of the neutral mesh), so
        // lips and blush stay attached to the skin while it deforms. This is shader paint, not geometry.
        m.shaderModifiers = [.surface: """
        float2 uv = _surface.diffuseTexcoord;
        float ax = fabs(uv.x);
        float t = clamp(1.0 - (ax / 0.084) * (ax / 0.084), 0.0, 1.0);
        float w = sqrt(t);
        float ym = -0.178 + 2.3 * ax * ax;
        float dy = uv.y - ym;
        float upper = (1.0 - smoothstep(0.016 * w + 0.002, 0.016 * w + 0.0048, dy)) * smoothstep(-0.003, 0.0005, dy);
        float lower = (1.0 - smoothstep(0.022 * w + 0.002, 0.022 * w + 0.0048, -dy)) * smoothstep(-0.003, 0.0005, -dy);
        float lipMask = (upper + lower) * (1.0 - smoothstep(0.070, 0.086, ax));
        float3 lipCol = float3(0.62, 0.27, 0.22);
        _surface.diffuse.rgb = mix(_surface.diffuse.rgb, lipCol, clamp(lipMask * 0.92, 0.0, 1.0));
        float2 cc = float2(ax - 0.128, uv.y + 0.100);
        float blush = exp(-dot(cc, cc) / (2.0 * 0.046 * 0.046)) * smoothstep(-0.02, 0.0, uv.y + 0.19);
        _surface.diffuse.rgb = mix(_surface.diffuse.rgb, float3(0.80, 0.36, 0.26), blush * 0.32);
        """,
        .fragment: """
        float fr = pow(1.0 - saturate(dot(normalize(_surface.normal), normalize(_surface.view))), 2.2);
        _output.color.rgb += fr * float3(0.26, 0.09, 0.04) * 0.40 + float3(0.075, 0.032, 0.016);
        """]
        return m
    }
    static func bodySkin() -> SCNMaterial {
        let m = pbr("skin_body", Pal.skin, rough: 0.52)
        m.shaderModifiers = [.fragment: """
        float fr = pow(1.0 - saturate(dot(normalize(_surface.normal), normalize(_surface.view))), 2.2);
        _output.color.rgb += fr * float3(0.26, 0.09, 0.04) * 0.40 + float3(0.075, 0.032, 0.016);
        """]
        return m
    }
    static func mouthInside() -> SCNMaterial { pbr("mouth_inside_dark", "#2A0D10", rough: 0.6) }
    static func teeth() -> SCNMaterial { pbr("teeth", "#F1E8DA", rough: 0.35) }
    static func tongue() -> SCNMaterial { pbr("tongue", "#C25B5E", rough: 0.5) }
    static func lips() -> SCNMaterial { pbr("lips", Pal.lips, rough: 0.42) }
    static func hair() -> SCNMaterial { pbr("hair", Pal.hair, rough: 0.46) }
    /// hair v2: nearly black dark brown, matte with broad soft highlights (not a wet helmet)
    static func hairV2() -> SCNMaterial {
        let m = pbr("hair_v2_matte", "#0F0A08", rough: 0.74)
        m.shaderModifiers = [.fragment: """
        float rim = pow(1.0 - saturate(dot(normalize(_surface.normal), normalize(_surface.view))), 3.0);
        _output.color.rgb += rim * float3(0.060, 0.040, 0.030);
        """]
        return m
    }
    static func brow() -> SCNMaterial { pbr("brows", Pal.brow, rough: 0.6) }
    static func hoodie() -> SCNMaterial {
        let m = pbr("hoodie_light_gray", Pal.hoodie, rough: 0.96)
        // soft knit fuzz: slight brightening at grazing angles
        m.shaderModifiers = [.fragment: """
        float fz = pow(1.0 - saturate(dot(normalize(_surface.normal), normalize(_surface.view))), 2.0);
        _output.color.rgb += fz * float3(0.10, 0.10, 0.11) * 0.45;
        """]
        return m
    }
    static func cord() -> SCNMaterial { pbr("hoodie_cord", Pal.hoodieCord, rough: 0.85) }
    static func shorts() -> SCNMaterial { pbr("shorts_black", Pal.shorts, rough: 0.9) }
    static func glasses() -> SCNMaterial { pbr("glasses_frame", Pal.glasses, rough: 0.22) }
    static func lens() -> SCNMaterial {
        let m = SCNMaterial(); m.name = "glasses_lens_clear"
        m.lightingModel = .blinn
        m.diffuse.contents = nsColor("#BFD8F0")
        m.specular.contents = NSColor.white
        m.shininess = 0.9
        m.transparency = 0.05
        m.transparencyMode = .default
        m.readsFromDepthBuffer = true
        m.isDoubleSided = true
        return m
    }
    static func backpack() -> SCNMaterial { pbr("backpack_dark_fabric", Pal.backpack, rough: 0.7) }
    static func backpackTrim() -> SCNMaterial { pbr("backpack_trim", Pal.backpackTrim, rough: 0.55) }
    static func sole() -> SCNMaterial { pbr("sandal_sole", Pal.sandalSole, rough: 0.6) }
    static func strap() -> SCNMaterial { pbr("sandal_strap", Pal.sandalStrap, rough: 0.5) }
    static func sclera() -> SCNMaterial { pbr("eye_white", "#F4EEE6", rough: 0.25) }
    static func iris() -> SCNMaterial { pbr("eye_iris", Pal.iris, rough: 0.2) }
    static func irisRim() -> SCNMaterial { pbr("eye_iris_rim", Pal.irisRim, rough: 0.2) }
    static func pupil() -> SCNMaterial { pbr("eye_pupil", "#07050A", rough: 0.1) }
    static func catchlight() -> SCNMaterial {
        let m = SCNMaterial(); m.name = "eye_catchlight"; m.lightingModel = .constant
        m.diffuse.contents = NSColor.white; return m
    }
}

// MARK: field helpers

/// piecewise smooth table lookup
func tab(_ ys: [Float], _ vs: [Float], _ y: Float) -> Float {
    if y <= ys[0] { return vs[0] }
    if y >= ys[ys.count - 1] { return vs[vs.count - 1] }
    var i = 0
    while y > ys[i + 1] { i += 1 }
    let t = (y - ys[i]) / (ys[i + 1] - ys[i])
    let s = t * t * (3 - 2 * t)
    return vs[i] + (vs[i + 1] - vs[i]) * s
}

/// 2D rounded rectangle distance (centre c, half size h, corner radius r)
@inline(__always) func sdRR2(_ x: Float, _ y: Float, _ hx: Float, _ hy: Float, _ r: Float) -> Float {
    let qx = abs(x) - hx + r, qy = abs(y) - hy + r
    return simd_length(V2(max(qx, 0), max(qy, 0))) + min(max(qx, qy), 0) - r
}

/// distance from point to 2D polyline
func dist2Poly(_ p: V2, _ pts: [V2]) -> Float {
    var d: Float = 1e9
    for i in 0..<(pts.count - 1) {
        let a = pts[i], b = pts[i + 1]
        let pa = p - a, ba = b - a
        let h = clampf(simd_dot(pa, ba) / simd_dot(ba, ba), 0, 1)
        d = min(d, simd_length(pa - ba * h))
    }
    return d
}

struct RNG {
    var s: UInt64
    init(_ seed: UInt64) { s = seed &* 6364136223846793005 &+ 1442695040888963407 }
    mutating func next() -> Float {
        s = s &* 6364136223846793005 &+ 1442695040888963407
        return Float((s >> 33) & 0xFFFFFF) / Float(0x1000000)
    }
    mutating func range(_ a: Float, _ b: Float) -> Float { a + (b - a) * next() }
}

/// Wrap a polygonised field into a named node with a material.
func meshNode(_ name: String, _ f: @escaping SDF, lo: V3, hi: V3, h: Float, material: SCNMaterial,
              shadow: Bool = true) -> SCNNode {
    let m = Mesher.polygonize(f, lo: lo, hi: hi, h: h, label: name)
    let g = Mesher.geometry(m)
    g.name = name + "_geometry"
    g.materials = [material]
    let n = SCNNode(geometry: g)
    n.name = name
    n.castsShadow = shadow
    return n
}
