// Checks that every SF Symbol the thumb tutorial coach mark spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/thumb-tutorial-try/mockup/symbols.swift   (writes design/thumb-tutorial-try/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/recording-tips/mockup/symbols.swift; only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

// name, weight: the record screen behind, the tips card, the marks round the knob, the status bar
let wanted: [(String, NSFont.Weight, String)] = [
    ("xmark", .semibold, "semibold"), ("xmark", .regular, "regular"), ("mic.fill", .regular, "regular"),
    ("textformat.size", .medium, "medium"), ("gauge.with.dots.needle.33percent", .medium, "medium"),
    ("circle.lefthalf.filled", .medium, "medium"), ("arrow.triangle.2.circlepath", .medium, "medium"),
    ("chevron.up", .semibold, "semibold"), ("chevron.down", .semibold, "semibold"), ("arrowtriangle.right.fill", .regular, "regular"),
    ("hand.raised", .semibold, "semibold"), ("arrow.up", .semibold, "semibold"), ("arrow.down", .semibold, "semibold"),
    ("play.fill", .semibold, "semibold"), ("checkmark.circle", .semibold, "semibold"), ("xmark.circle", .semibold, "semibold"),
    ("hand.point.up.left.fill", .regular, "regular"), ("hand.point.up.left", .regular, "regular"),
    ("rectangle.inset.bottomtrailing.filled", .medium, "medium"),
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
