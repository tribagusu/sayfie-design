// Checks that every SF Symbol the cover tabs spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/cover-tabs/mockup/symbols.swift   (writes design/cover-tabs/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/landscape-player-trim/mockup/symbols.swift; only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

// name, weight: the page and its pane, the Cover pane's controls, the Save to Photos pill, the system colour picker sketch, the status bar
let wanted: [(String, NSFont.Weight, String)] = [
    ("xmark", .regular, "regular"), ("xmark", .semibold, "semibold"), ("checkmark", .semibold, "semibold"),
    ("play.fill", .semibold, "semibold"), ("arrow.up.left.and.arrow.down.right", .semibold, "semibold"),
    ("minus", .bold, "bold"), ("plus", .bold, "bold"), ("plus", .semibold, "semibold"),
    ("square.and.arrow.down", .semibold, "semibold"), ("square.and.arrow.down", .bold, "bold"),
    ("rectangle.portrait", .regular, "regular"), ("rectangle", .regular, "regular"),
    ("hand.draw", .regular, "regular"), ("hand.pinch", .regular, "regular"),
    ("arrow.left.and.right", .regular, "regular"),
    ("scissors", .regular, "regular"), ("captions.bubble", .regular, "regular"), ("photo", .regular, "regular"),
    ("crop", .regular, "regular"), ("photo.on.rectangle.angled", .regular, "regular"),
    ("eyedropper", .regular, "regular"), ("xmark.circle.fill", .regular, "regular"),
    ("exclamationmark.triangle.fill", .semibold, "semibold"), ("arrow.down.to.line", .bold, "bold"),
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
