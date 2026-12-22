// Checks that every SF Symbol the edit-layout spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/edit-layout/mockup/symbols.swift   (writes design/edit-layout/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/b-roll-on-screen/mockup/symbols.swift; only the list changed. A missing symbol prints MISSING and the build stops on it.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

// name, weight
let wanted: [(String, NSFont.Weight, String)] = [
    // top bar, pane bar, playback row
    ("xmark", .medium, "medium"), ("xmark", .semibold, "semibold"), ("checkmark", .semibold, "semibold"),
    ("chevron.left", .semibold, "semibold"), ("play.fill", .semibold, "semibold"),
    ("arrow.up.left.and.arrow.down.right", .semibold, "semibold"), ("square.and.arrow.down", .bold, "bold"),
    // tool strip (Overlay keeps the B-Roll tile's glyph) and the Overlay row
    ("scissors", .regular, "regular"), ("captions.bubble", .regular, "regular"), ("photo", .regular, "regular"),
    ("crop", .regular, "regular"), ("photo.on.rectangle.angled", .regular, "regular"), ("music.note", .regular, "regular"),
    ("rectangle.inset.bottomtrailing.filled", .regular, "regular"),
    ("photo.badge.plus", .regular, "regular"), ("photo.badge.plus", .semibold, "semibold"), ("trash", .regular, "regular"),
    // lanes, notices, panes
    ("plus", .semibold, "semibold"), ("plus", .bold, "bold"), ("minus", .bold, "bold"), ("trash", .semibold, "semibold"),
    ("arrow.uturn.backward", .semibold, "semibold"), ("pencil", .semibold, "semibold"), ("play", .semibold, "semibold"),
    ("rotate.right", .semibold, "semibold"), ("hand.draw", .regular, "regular"), ("hand.pinch", .regular, "regular"),
    // Export sheet
    ("iphone", .regular, "regular"), ("arrow.down.to.line", .bold, "bold"), ("square.and.arrow.up", .bold, "bold"),
    ("doc.text", .semibold, "semibold"),
    // second grill (2026-12-06): tool bars, Undo and Redo, sub-tool icons
    ("chevron.left.2", .semibold, "semibold"), ("arrow.uturn.backward", .regular, "regular"), ("arrow.uturn.forward", .regular, "regular"),
    ("text.alignleft", .regular, "regular"), ("textformat", .regular, "regular"), ("textformat.size", .regular, "regular"),
    ("rectangle.bottomhalf.inset.filled", .regular, "regular"), ("paintpalette", .regular, "regular"), ("aspectratio", .regular, "regular"),
    ("rotate.right", .regular, "regular"), ("arrow.counterclockwise", .regular, "regular"), ("square.and.arrow.down", .regular, "regular"),
    ("character.textbox", .regular, "regular"), ("captions.bubble", .regular, "regular"),
    // status bars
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
