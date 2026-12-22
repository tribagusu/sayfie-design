// Checks that every SF Symbol the Listen AI voice UI spec names exists on this Mac, and renders each as a monochrome PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/listen-ai-voice/ui/src/symbols.swift   (writes assets/symbols/<name>-<weight>.png and symbols.json)
// Adapted from design/pro-subscription/mockup/symbols.swift; only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let wanted: [(String, NSFont.Weight, String)] = [
    // Listen as built
    ("chevron.backward", .semibold, "semibold"), ("backward.end", .semibold, "semibold"), ("forward.end", .semibold, "semibold"),
    ("play.fill", .medium, "medium"), ("pause.fill", .medium, "medium"), ("arrow.counterclockwise", .medium, "medium"),
    ("record.circle", .medium, "medium"), ("person.wave.2", .regular, "regular"),
    // the voice bar's glyphs
    ("waveform", .medium, "medium"), ("checkmark.circle.fill", .medium, "medium"), ("wifi.slash", .medium, "medium"),
    ("exclamationmark.circle", .medium, "medium"), ("clock", .medium, "medium"), ("pause.circle", .medium, "medium"),
    ("creditcard", .medium, "medium"), ("arrow.clockwise", .medium, "medium"), ("xmark", .medium, "medium"),
    ("person.crop.circle.badge.questionmark", .medium, "medium"), ("pencil", .medium, "medium"), ("sparkles", .medium, "medium"),
    ("info.circle", .medium, "medium"), ("lock.fill", .medium, "medium"),
    // sentence marks
    ("pencil", .semibold, "semibold"), ("plus", .semibold, "semibold"), ("minus.circle", .semibold, "semibold"),
    // voice sheet, confirmation
    ("stop.fill", .medium, "medium"), ("star", .medium, "medium"), ("star.fill", .medium, "medium"), ("star", .regular, "regular"), ("star.fill", .regular, "regular"), ("checkmark", .semibold, "semibold"),
    ("chevron.down", .semibold, "semibold"), ("chevron.up.chevron.down", .semibold, "semibold"), ("chevron.right", .semibold, "semibold"),
    ("arrow.down.circle", .medium, "medium"), ("magnifyingglass", .medium, "medium"),
    // status bar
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
