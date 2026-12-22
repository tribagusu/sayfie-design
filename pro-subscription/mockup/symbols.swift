// Checks that every SF Symbol the Pro subscription spec names exists, and renders each as a monochrome PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/pro-subscription/mockup/symbols.swift   (writes design/pro-subscription/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
// Copied from design/pro-plans/mockup/symbols.swift; only the list changed.
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let wanted: [(String, NSFont.Weight, String)] = [
    // the tile (new)
    ("checkmark.circle.fill", .medium, "medium"), ("circle", .medium, "medium"), ("pause.circle", .medium, "medium"),
    // Get Pro as built: Close, What Pro adds, notices, the result disc
    ("xmark", .medium, "medium"), ("arrow.down.to.line", .medium, "medium"), ("infinity", .medium, "medium"),
    ("captions.bubble", .medium, "medium"), ("rectangle.inset.bottomtrailing.filled", .medium, "medium"),
    ("photo.on.rectangle.angled", .medium, "medium"), ("arrow.right.and.line.vertical.and.arrow.left", .medium, "medium"),
    ("textformat", .medium, "medium"), ("calendar", .medium, "medium"), ("info.circle", .medium, "medium"),
    ("exclamationmark.circle", .medium, "medium"), ("wifi.slash", .medium, "medium"), ("hourglass", .medium, "medium"),
    ("clock", .medium, "medium"), ("checkmark", .bold, "bold"), ("clock", .bold, "bold"),
    // new here: the AI voice line, the lock screen, the notifications row
    ("waveform", .medium, "medium"), ("lock.fill", .semibold, "semibold"), ("flashlight.off.fill", .regular, "regular"),
    ("camera.fill", .regular, "regular"), ("speaker.wave.2.fill", .medium, "medium"), ("play.fill", .medium, "medium"),
    // Settings and Projects
    ("chevron.backward", .semibold, "semibold"), ("chevron.right", .semibold, "semibold"), ("gearshape", .regular, "regular"),
    ("plus", .semibold, "semibold"), ("ellipsis", .medium, "medium"), ("doc.text", .regular, "regular"),
    ("checkmark.circle", .medium, "medium"), ("arrow.up.right", .medium, "medium"),
    // the status bar
    ("cellularbars", .semibold, "semibold"), ("wifi", .semibold, "semibold"), ("battery.100", .regular, "regular"),
]
var manifest: [[String: Any]] = []
for (name, weight, wname) in wanted {
    guard let base = NSImage(systemSymbolName: name, accessibilityDescription: nil) else {
        print("MISSING \(name)"); manifest.append(["name": name, "exists": false]); continue
    }
    // Monochrome, so a fill symbol keeps its knocked-out inner glyph (a palette colours every layer, filling the check in); the mockups use only the alpha.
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
