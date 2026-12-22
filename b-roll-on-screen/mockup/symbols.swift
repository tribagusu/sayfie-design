// Checks that every SF Symbol the B-roll on screen spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/b-roll-on-screen/mockup/symbols.swift   (writes design/b-roll-on-screen/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/captions-tabs/mockup/symbols.swift; only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

// name, weight: the page and its pane, the Captions pane's parts, the strip, the status bar
let wanted: [(String, NSFont.Weight, String)] = [
    ("xmark", .medium, "medium"), ("xmark", .semibold, "semibold"), ("checkmark", .semibold, "semibold"),
    ("play.fill", .semibold, "semibold"), ("arrow.up.left.and.arrow.down.right", .semibold, "semibold"),
    ("trash", .semibold, "semibold"), ("photo.badge.plus", .semibold, "semibold"),
    ("hand.draw", .regular, "regular"), ("hand.pinch", .regular, "regular"), ("crop", .regular, "regular"),
    ("hand.tap", .regular, "regular"), ("pip.fill", .semibold, "semibold"), ("rectangle.fill", .semibold, "semibold"),
    ("rectangle.dashed", .semibold, "semibold"), ("photo.on.rectangle", .regular, "regular"),
    ("exclamationmark.triangle", .regular, "regular"), ("arrow.down.to.line", .bold, "bold"),
    ("scissors", .regular, "regular"), ("captions.bubble", .regular, "regular"), ("photo", .regular, "regular"),
    ("photo.on.rectangle.angled", .regular, "regular"), ("music.note", .regular, "regular"),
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
