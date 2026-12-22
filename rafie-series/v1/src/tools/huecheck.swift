// Purple / violet audit for PNG images. Counts pixels whose HSV hue is in the purple-violet range.
// Range: hue 248 to 335 degrees, saturation >= 0.20, value >= 0.20 (so near-gray and near-black pixels are ignored).
// Cobalt blue sits around hue 222 to 232 and stays outside the range. Warm coral/pink is below 20 or above 335.
// usage: huecheck <png> [maxAllowedPercent] [mask-out.png: dims everything and paints purple-range pixels magenta]   exit code 1 when the share is above the limit (default 0.0 means "none")
// Also prints a coarse hue histogram of saturated pixels (30 degree bins) so a reviewer can see the actual palette.
import Foundation
import CoreGraphics
import ImageIO

let a = CommandLine.arguments
guard a.count >= 2, let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, nil), let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("cannot read"); exit(2) }
let limit = a.count >= 3 ? Double(a[2]) ?? 0 : 0
let W = img.width, H = img.height
var px = [UInt8](repeating: 0, count: W * H * 4)
let ctx = CGContext(data: &px, width: W, height: H, bitsPerComponent: 8, bytesPerRow: W * 4, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.draw(img, in: CGRect(x: 0, y: 0, width: W, height: H))
var purple = 0, counted = 0, sat = 0
var bins = [Int](repeating: 0, count: 12)
var worst: (Int, Int, Int, Double)? = nil
var grid = [Int](repeating: 0, count: 64)
let maskPath = a.count >= 4 ? a[3] : nil
var mask = [UInt8](repeating: 0, count: W * H * 4)
for i in 0..<(W * H) {
    let al = Double(px[i * 4 + 3]) / 255; if al < 0.5 { continue }
    counted += 1
    let r = Double(px[i * 4]) / 255 / al, g = Double(px[i * 4 + 1]) / 255 / al, b = Double(px[i * 4 + 2]) / 255 / al
    let mx = max(r, g, b), mn = min(r, g, b), d = mx - mn
    if mx < 0.20 || d / mx < 0.20 { continue }
    sat += 1
    var h: Double
    if d == 0 { h = 0 } else if mx == r { h = 60 * (((g - b) / d).truncatingRemainder(dividingBy: 6)) } else if mx == g { h = 60 * ((b - r) / d + 2) } else { h = 60 * ((r - g) / d + 4) }
    if h < 0 { h += 360 }
    bins[min(11, Int(h / 30))] += 1
    if h >= 248 && h <= 335 { purple += 1; mask[i * 4] = 255; mask[i * 4 + 1] = 0; mask[i * 4 + 2] = 255; mask[i * 4 + 3] = 255; grid[(i / W) * 8 / H * 8 + (i % W) * 8 / W] += 1; if worst == nil { worst = (i % W, i / W, 0, h) } }
}
let pct = counted > 0 ? Double(purple) * 100 / Double(counted) : 0
print(String(format: "%@: purple-range pixels %d of %d opaque (%.4f%%); saturated pixels %d", (a[1] as NSString).lastPathComponent, purple, counted, pct, sat))
print("hue bins (30 deg):", bins.enumerated().map { "\($0.offset * 30):\($0.element)" }.joined(separator: " "))
if purple > 0 { print("purple by 8x8 grid (row, then column):"); for r in 0..<8 { print((0..<8).map { String(format: "%6d", grid[r * 8 + $0]) }.joined()) } }
if let w = worst { print("first purple pixel at x \(w.0) y \(w.1) hue \(Int(w.3))") }
if let mp = maskPath { for i in 0..<(W * H) where mask[i * 4 + 3] == 0 { mask[i * 4] = UInt8(px[i * 4] / 3); mask[i * 4 + 1] = UInt8(px[i * 4 + 1] / 3); mask[i * 4 + 2] = UInt8(px[i * 4 + 2] / 3); mask[i * 4 + 3] = 255 }
    let mc = CGContext(data: &mask, width: W, height: H, bitsPerComponent: 8, bytesPerRow: W * 4, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: mp) as CFURL, "public.png" as CFString, 1, nil)!; CGImageDestinationAddImage(d, mc.makeImage()!, nil); CGImageDestinationFinalize(d) }
exit(pct > limit ? 1 : 0)
