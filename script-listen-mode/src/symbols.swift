// Checks that every SF Symbol the script-listen-mode screens draw exists on this Mac, and renders each as a monochrome PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/script-listen-mode/src/symbols.swift   (writes assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/listen-voice-ready/src/symbols.swift (2026-12-23); only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let wanted: [(String, NSFont.Weight, String)] = [
    // script-listen-mode (2026-12-23): the mode button candidates and everything the screens draw
    ("headphones", .semibold, "semibold"), ("headphones", .medium, "medium"), ("doc.text", .semibold, "semibold"), ("doc.text", .medium, "medium"),
    ("text.page", .semibold, "semibold"), ("square.and.pencil", .semibold, "semibold"), ("pencil.line", .semibold, "semibold"), ("character.cursor.ibeam", .semibold, "semibold"),
    ("chevron.backward", .semibold, "semibold"), ("record.circle", .semibold, "semibold"), ("keyboard.chevron.compact.down", .semibold, "semibold"),
    ("arrow.counterclockwise", .semibold, "semibold"), ("backward.end.fill", .semibold, "semibold"), ("forward.end.fill", .semibold, "semibold"),
    ("play.fill", .semibold, "semibold"), ("pause.fill", .semibold, "semibold"), ("chevron.up.chevron.down", .semibold, "semibold"),
    ("exclamationmark.triangle", .medium, "medium"), ("clock", .medium, "medium"), ("ellipsis", .semibold, "semibold"), ("star.fill", .medium, "medium"),
    ("waveform", .medium, "medium"), ("pencil", .semibold, "semibold"), ("pencil", .medium, "medium"), ("plus", .semibold, "semibold"), ("minus.circle", .semibold, "semibold"), ("xmark", .medium, "medium"),
    ("speaker.wave.2", .medium, "medium"), ("checkmark", .semibold, "semibold"), ("clock.arrow.circlepath", .medium, "medium"),
    ("shift", .regular, "regular"), ("delete.left", .regular, "regular"), ("face.smiling", .regular, "regular"), ("globe", .regular, "regular"), ("mic", .regular, "regular"),
    ("cellularbars", .semibold, "semibold"), ("wifi", .semibold, "semibold"), ("battery.100", .regular, "regular"),
]
var manifest: [[String: Any]] = []
for (name, weight, wname) in wanted {
    guard let base = NSImage(systemSymbolName: name, accessibilityDescription: nil) else {
        print("MISSING \(name)"); manifest.append(["name": name, "exists": false]); continue
    }
    let config = NSImage.SymbolConfiguration(pointSize: 128, weight: weight)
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
