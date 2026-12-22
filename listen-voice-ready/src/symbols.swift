// Checks that every SF Symbol the Listen dock spec names exists on this Mac, and renders each as a monochrome PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/listen-voice-ready/src/symbols.swift   (writes assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/listen-ai-voice/ui/src/symbols.swift; only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let wanted: [(String, NSFont.Weight, String)] = [
    // the dock, as built (for the before board)
    ("backward.end", .semibold, "semibold"), ("forward.end", .semibold, "semibold"), ("arrow.counterclockwise", .medium, "medium"),
    // the new one-row dock
    ("backward.end.fill", .semibold, "semibold"), ("forward.end.fill", .semibold, "semibold"),
    ("play.fill", .semibold, "semibold"), ("pause.fill", .semibold, "semibold"), ("play.fill", .medium, "medium"), ("pause.fill", .medium, "medium"),
    ("arrow.counterclockwise", .semibold, "semibold"), ("gobackward", .semibold, "semibold"), ("arrow.trianglehead.counterclockwise", .semibold, "semibold"),
    ("repeat.1", .semibold, "semibold"), ("arrow.uturn.backward", .semibold, "semibold"),
    ("chevron.up.chevron.down", .semibold, "semibold"), ("chevron.down", .semibold, "semibold"), ("checkmark", .semibold, "semibold"),
    ("record.circle", .medium, "medium"),
    // Listen around the dock (unchanged)
    ("chevron.backward", .semibold, "semibold"), ("person.wave.2", .regular, "regular"),
    ("waveform", .medium, "medium"), ("pencil", .medium, "medium"), ("xmark", .medium, "medium"), ("clock", .medium, "medium"),
    ("wifi.slash", .medium, "medium"), ("exclamationmark.circle", .medium, "medium"), ("checkmark.circle.fill", .medium, "medium"),
    ("creditcard", .medium, "medium"), ("person.crop.circle.badge.questionmark", .medium, "medium"),
    ("pencil", .semibold, "semibold"), ("plus", .semibold, "semibold"), ("minus.circle", .semibold, "semibold"),
    // listen-voice-ready (2026-12-18): the old notice band, the menu
    ("speaker.wave.2", .medium, "medium"), ("checkmark", .medium, "medium"), ("ellipsis", .semibold, "semibold"),
    // the voice sheet (copied from listen-voice-picker, which rendered these separately)
    ("star", .regular, "regular"), ("star.fill", .regular, "regular"), ("stop.fill", .medium, "medium"), ("chevron.right", .semibold, "semibold"), ("arrow.down.circle", .medium, "medium"), ("pause.circle", .medium, "medium"),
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
