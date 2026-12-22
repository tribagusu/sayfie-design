// Checks that every SF Symbol the music-pane spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/music-pane/mockup/symbols.swift   (writes design/music-pane/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/edit-layout/mockup/symbols.swift; only the list changed. A missing symbol prints MISSING and lib.mjs throws on it.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let wanted: [(String, NSFont.Weight, String)] = [
    // top bar, playback row (as built)
    ("xmark", .medium, "medium"), ("chevron.left", .semibold, "semibold"), ("chevron.left.2", .semibold, "semibold"),
    ("play.fill", .semibold, "semibold"), ("pause.fill", .semibold, "semibold"),
    ("arrow.up.left.and.arrow.down.right", .semibold, "semibold"),
    ("arrow.uturn.backward", .regular, "regular"), ("arrow.uturn.forward", .regular, "regular"),
    // tool strip (as built, plus Music)
    ("scissors", .regular, "regular"), ("captions.bubble", .regular, "regular"), ("photo", .regular, "regular"),
    ("crop", .regular, "regular"), ("photo.on.rectangle.angled", .regular, "regular"), ("music.note", .regular, "regular"),
    // Music bar
    ("music.note.list", .regular, "regular"), ("speaker.wave.2", .regular, "regular"), ("righttriangle", .regular, "regular"),
    ("plus.square.on.square", .regular, "regular"), ("arrow.triangle.2.circlepath", .regular, "regular"), ("trash", .regular, "regular"),
    // lanes and blocks
    ("plus", .semibold, "semibold"), ("music.note", .semibold, "semibold"), ("exclamationmark.triangle", .semibold, "semibold"),
    // Volume pane rail ends
    ("speaker.fill", .regular, "regular"), ("speaker.wave.3.fill", .regular, "regular"),
    // picker rows
    ("folder.badge.plus", .regular, "regular"), ("exclamationmark.triangle", .regular, "regular"),
    // confirm panel, Settings, Storage
    ("trash", .semibold, "semibold"), ("chevron.right", .semibold, "semibold"), ("iphone", .regular, "regular"),
    ("icloud.slash", .regular, "regular"),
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
