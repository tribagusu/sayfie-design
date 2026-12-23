// Checks that every SF Symbol the split take bar spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/split-take-bar/mockup/symbols.swift   (copied from design/recording-tips/mockup/symbols.swift; only the list changed)
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let wanted: [(String, NSFont.Weight, String)] = [
    ("xmark", .semibold, "semibold"), ("mic.fill", .regular, "regular"),
    ("textformat.size", .regular, "regular"), ("gauge.with.dots.needle.33percent", .regular, "regular"),
    ("circle.lefthalf.filled", .regular, "regular"), ("arrow.triangle.2.circlepath", .semibold, "semibold"),
    ("speaker.wave.2.fill", .semibold, "semibold"), ("pencil", .semibold, "semibold"),
    ("chevron.left", .bold, "bold"), ("chevron.right", .bold, "bold"), ("chevron.left", .semibold, "semibold"), ("chevron.right", .semibold, "semibold"),
    ("chevron.up", .semibold, "semibold"), ("chevron.down", .semibold, "semibold"), ("arrowtriangle.right.fill", .regular, "regular"),
    ("play.fill", .regular, "regular"), ("arrow.counterclockwise", .regular, "regular"), ("film", .regular, "regular"),
    ("play.square.stack", .regular, "regular"), ("questionmark.circle", .semibold, "semibold"),
    ("hand.point.up.left.fill", .regular, "regular"), ("hand.tap.fill", .regular, "regular"),
    ("cellularbars", .semibold, "semibold"), ("wifi", .semibold, "semibold"), ("battery.100", .regular, "regular"),
]
var manifest: [[String: Any]] = []
for (name, weight, wname) in wanted {
    guard let base = NSImage(systemSymbolName: name, accessibilityDescription: nil) else {
        print("MISSING \(name)"); manifest.append(["name": name, "exists": false]); continue
    }
    let config = NSImage.SymbolConfiguration(pointSize: 128, weight: weight)
        .applying(NSImage.SymbolConfiguration(paletteColors: [.white]))
    guard let img = base.withSymbolConfiguration(config) else { print("NOCONFIG \(name)"); continue }
    let size = img.size
    let scale: CGFloat = 2
    guard let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: Int(size.width * scale), pixelsHigh: Int(size.height * scale),
        bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
        bytesPerRow: 0, bitsPerPixel: 0)
    else { continue }
    rep.size = size
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    img.draw(in: NSRect(origin: .zero, size: size))
    NSGraphicsContext.restoreGraphicsState()
    let file = out.appendingPathComponent("\(name)-\(wname).png")
    try rep.representation(using: .png, properties: [:])!.write(to: file)
    manifest.append(["name": name, "weight": wname, "exists": true, "w": size.width, "h": size.height])
    print("ok \(name) \(wname) \(Int(size.width))x\(Int(size.height))")
}
let json = try JSONSerialization.data(withJSONObject: manifest, options: [.prettyPrinted, .sortedKeys])
try json.write(to: out.appendingPathComponent("symbols.json"))
