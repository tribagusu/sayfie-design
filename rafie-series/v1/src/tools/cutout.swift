// Cutout of the large portrait on rafie-character-sheet-v4.png (generated concept art, NOT a 3D model).
// Keys out the saturated blue backdrop (blue minus max(red, green)), keeps the largest connected
// opaque region, removes blue spill on edges, upscales 2x with Lanczos and writes a transparent PNG.
// usage: cutout <sheet.png> <out.png> [x y w h]
import Foundation
import CoreGraphics
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 3 else { print("usage: cutout <in> <out> [x y w h]"); exit(1) }
guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: args[1]) as CFURL, nil),
      let full = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("cannot read input"); exit(2) }
var cx = 1152, cy = 20, cw = 520, ch = 470
if args.count >= 7 { cx = Int(args[3])!; cy = Int(args[4])!; cw = Int(args[5])!; ch = Int(args[6])! }
guard let crop = full.cropping(to: CGRect(x: cx, y: cy, width: cw, height: ch)) else { print("crop failed"); exit(3) }

let W = cw, H = ch
var px = [UInt8](repeating: 0, count: W * H * 4)
let cs = CGColorSpaceCreateDeviceRGB()
let ctx = CGContext(data: &px, width: W, height: H, bitsPerComponent: 8, bytesPerRow: W * 4, space: cs,
                    bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.draw(crop, in: CGRect(x: 0, y: 0, width: W, height: H))

func sm(_ x: Double, _ a: Double, _ b: Double) -> Double { let t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
var alpha = [Double](repeating: 1, count: W * H)
for i in 0..<(W * H) {
    let r = Double(px[i * 4]), g = Double(px[i * 4 + 1]), b = Double(px[i * 4 + 2])
    let blueness = b - max(r, g)
    alpha[i] = 1 - sm(blueness, 16, 46)
}
// largest connected region with alpha > 0.5
var label = [Int](repeating: -1, count: W * H)
var sizes: [Int] = []
for s in 0..<(W * H) where alpha[s] > 0.5 && label[s] < 0 {
    let id = sizes.count; var n = 0; var stack = [s]; label[s] = id
    while let p = stack.popLast() {
        n += 1
        let x = p % W, y = p / W
        for (dx, dy) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
            let nx = x + dx, ny = y + dy
            if nx < 0 || ny < 0 || nx >= W || ny >= H { continue }
            let q = ny * W + nx
            if label[q] < 0 && alpha[q] > 0.5 { label[q] = id; stack.append(q) }
        }
    }
    sizes.append(n)
}
let keep = sizes.firstIndex(of: sizes.max() ?? 0) ?? 0
for i in 0..<(W * H) where label[i] != keep && alpha[i] > 0 {
    // keep soft fringe pixels adjacent to the main body, drop stray islands
    alpha[i] = alpha[i] > 0.5 ? 0 : alpha[i]
}
// 1px erosion of the matte to kill the dark-blue halo, then despill
var a2 = alpha
for y in 1..<(H - 1) { for x in 1..<(W - 1) {
    var m = alpha[y * W + x]
    for dy in -1...1 { for dx in -1...1 { m = min(m, alpha[(y + dy) * W + x + dx] + 0.18) } }
    a2[y * W + x] = m
}}
// soften the matte (separable 5-tap binomial) so edges are smooth after upscaling, then re-steepen
func blur5(_ src: [Double]) -> [Double] {
    let k = [1.0, 4, 6, 4, 1].map { $0 / 16 }
    var tmp = src, dst = src
    for y in 0..<H { for x in 2..<(W - 2) { var v = 0.0; for i in -2...2 { v += src[y * W + x + i] * k[i + 2] }; tmp[y * W + x] = v } }
    for y in 2..<(H - 2) { for x in 0..<W { var v = 0.0; for i in -2...2 { v += tmp[(y + i) * W + x] * k[i + 2] }; dst[y * W + x] = v } }
    return dst
}
a2 = blur5(blur5(a2))
// Rev 1: the hood/sleeve edge on the right side of the source is ragged and semi-transparent (a pale smear in the composite).
// In that region only (x > 66%, y > 45% of the crop) smooth the matte harder and cut it at a firmer threshold. Hair, face and left edge are untouched.
let hard = blur5(blur5(blur5(blur5(a2))))
var a3 = a2
for y in 0..<H { for x in 0..<W where Double(x) > Double(W) * 0.66 && Double(y) > Double(H) * 0.45 {
    let t = min(1, max(0, (Double(x) - Double(W) * 0.66) / (Double(W) * 0.06)))
    a3[y * W + x] = a2[y * W + x] * (1 - t) + sm(hard[y * W + x], 0.42, 0.62) * t
} }
a2 = a3
var out = [UInt8](repeating: 0, count: W * H * 4)
for i in 0..<(W * H) {
    var r = Double(px[i * 4]), g = Double(px[i * 4 + 1]), b = Double(px[i * 4 + 2])
    let a = sm(a2[i], 0.28, 0.86)
    if a < 0.98 { b = min(b, max(r, g) + 6) } // despill: no blue above the warm channels on edges
    out[i * 4] = UInt8(min(255, r * a)); out[i * 4 + 1] = UInt8(min(255, g * a)); out[i * 4 + 2] = UInt8(min(255, b * a))
    out[i * 4 + 3] = UInt8(min(255, a * 255))
}
let provider = CGDataProvider(data: Data(out) as CFData)!
let small = CGImage(width: W, height: H, bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: W * 4, space: cs,
                    bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.premultipliedLast.rawValue),
                    provider: provider, decode: nil, shouldInterpolate: true, intent: .defaultIntent)!
// 2x Lanczos + light sharpen
let ci = CIImage(cgImage: small)
let lz = CIFilter(name: "CILanczosScaleTransform")!
lz.setValue(ci, forKey: kCIInputImageKey); lz.setValue(2.0, forKey: kCIInputScaleKey); lz.setValue(1.0, forKey: kCIInputAspectRatioKey)
let sharp = CIFilter(name: "CISharpenLuminance")!
sharp.setValue(lz.outputImage!, forKey: kCIInputImageKey); sharp.setValue(0.35, forKey: kCIInputSharpnessKey)
let cictx = CIContext()
guard let big = cictx.createCGImage(sharp.outputImage!, from: CGRect(x: 0, y: 0, width: W * 2, height: H * 2), format: .RGBA8, colorSpace: cs) else { print("scale failed"); exit(4) }
// Rev 1 hue guard: the generated source has a faint violet sheen in the hair highlights (about 0.8% of pixels, hue 246 to 337).
// Those pixels are pulled to neutral blue-black (hue up to 290 becomes cobalt-ish 225, above 290 is desaturated). Skin, hoodie,
// glasses, backpack and edges are not touched (they never fall in that range with saturation above 0.15).
func hueGuard(_ img: CGImage) -> (CGImage, Int) {
    let w = img.width, h = img.height
    var px = [UInt8](repeating: 0, count: w * h * 4)
    let c = CGContext(data: &px, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    c.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
    var changed = 0
    for i in 0..<(w * h) {
        let al = Double(px[i * 4 + 3]) / 255; if al < 0.02 { continue }
        let r = Double(px[i * 4]) / 255 / al, g = Double(px[i * 4 + 1]) / 255 / al, b = Double(px[i * 4 + 2]) / 255 / al
        let mx = max(r, g, b), mn = min(r, g, b), d = mx - mn
        if mx < 0.12 || d / mx < 0.12 { continue }
        var hh: Double
        if mx == r { hh = 60 * (((g - b) / d).truncatingRemainder(dividingBy: 6)) } else if mx == g { hh = 60 * ((b - r) / d + 2) } else { hh = 60 * ((r - g) / d + 4) }
        if hh < 0 { hh += 360 }
        if hh < 240 || hh > 337 { continue }
        var s = d / mx; let v = mx; var nh = hh
        if hh <= 290 { nh = 222; s = min(s, 0.22) } else { s = 0.07 }
        let cc = v * s, hp = nh / 60, xx = cc * (1 - abs(hp.truncatingRemainder(dividingBy: 2) - 1)), m = v - cc
        var rgb: (Double, Double, Double)
        switch Int(hp) { case 0: rgb = (cc, xx, 0); case 1: rgb = (xx, cc, 0); case 2: rgb = (0, cc, xx); case 3: rgb = (0, xx, cc); case 4: rgb = (xx, 0, cc); default: rgb = (cc, 0, xx) }
        px[i * 4] = UInt8(min(255, (rgb.0 + m) * al * 255)); px[i * 4 + 1] = UInt8(min(255, (rgb.1 + m) * al * 255)); px[i * 4 + 2] = UInt8(min(255, (rgb.2 + m) * al * 255))
        changed += 1
    }
    return (c.makeImage()!, changed)
}
let (guarded, nGuard) = hueGuard(big)
print("hue guard adjusted", nGuard, "hair highlight pixels")
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: args[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, guarded, nil)
print(CGImageDestinationFinalize(dest) ? "wrote \(args[2]) \(big.width)x\(big.height); region \(sizes[keep]) px of \(W * H)" : "write failed")
