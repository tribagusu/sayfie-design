// Final palette pass for an exported PNG, in place. Chrome anti-aliasing blends a 1 px line between a warm fill (coral, saffron)
// and a navy or cobalt neighbour, and that blend can land in the purple-violet hue range. This pass finds such pixels
// (hue 244 to 337, saturation 0.17 or more, value 0.15 or more) and pulls them to cobalt blue (hue up to 290) or to a near-neutral (hue above 290).
// Near-neutral grays (saturation below 0.17) are left alone. It does not touch pixels outside that hue range, so Fie's skin, hoodie, glasses and the flat fills are unchanged.
// usage: hueguard <png>      prints how many pixels were adjusted
import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
guard a.count >= 2, let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, nil), let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("cannot read"); exit(2) }
let w = img.width, h = img.height
var px = [UInt8](repeating: 0, count: w * h * 4)
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
let c = CGContext(data: &px, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
c.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
var changed = 0
for i in 0..<(w * h) {
    let r = Double(px[i * 4]) / 255, g = Double(px[i * 4 + 1]) / 255, b = Double(px[i * 4 + 2]) / 255
    let mx = max(r, g, b), mn = min(r, g, b), d = mx - mn
    if mx < 0.15 || d / mx < 0.17 { continue }
    var hh: Double
    if mx == r { hh = 60 * (((g - b) / d).truncatingRemainder(dividingBy: 6)) } else if mx == g { hh = 60 * ((b - r) / d + 2) } else { hh = 60 * ((r - g) / d + 4) }
    if hh < 0 { hh += 360 }
    if hh < 244 || hh > 337 { continue }
    var s = d / mx; let v = mx; var nh = hh
    if hh <= 290 { nh = 224 } else { s = min(s, 0.10) }
    let cc = v * s, hp = nh / 60, xx = cc * (1 - abs(hp.truncatingRemainder(dividingBy: 2) - 1)), m = v - cc
    var rgb: (Double, Double, Double)
    switch Int(hp) { case 0: rgb = (cc, xx, 0); case 1: rgb = (xx, cc, 0); case 2: rgb = (0, cc, xx); case 3: rgb = (0, xx, cc); case 4: rgb = (xx, 0, cc); default: rgb = (cc, 0, xx) }
    px[i * 4] = UInt8(min(255, (rgb.0 + m) * 255)); px[i * 4 + 1] = UInt8(min(255, (rgb.1 + m) * 255)); px[i * 4 + 2] = UInt8(min(255, (rgb.2 + m) * 255))
    changed += 1
}
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, c.makeImage()!, nil)
guard CGImageDestinationFinalize(dest) else { print("write failed"); exit(3) }
print("\((a[1] as NSString).lastPathComponent): hue guard adjusted \(changed) of \(w * h) pixels (\(String(format: "%.4f", Double(changed) * 100 / Double(w * h)))%)")
