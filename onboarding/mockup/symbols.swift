// Checks that every SF Symbol the onboarding spec names exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/onboarding/mockup/symbols.swift   (writes design/onboarding/mockup/assets/symbols/<name>-<weight>.png and symbols.json)
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

// name, weight: the line glyphs, the drawings' marks, the alert's page, the status bar
let wanted: [(String, NSFont.Weight, String)] = [
    ("text.viewfinder", .semibold, "semibold"), ("gauge.with.dots.needle.33percent", .semibold, "semibold"), ("gauge.with.dots.needle.33percent", .medium, "medium"),
    ("scissors", .semibold, "semibold"), ("headphones", .semibold, "semibold"), ("film", .semibold, "semibold"),
    ("lock", .semibold, "semibold"), ("lock.fill", .semibold, "semibold"), ("square.and.arrow.up", .semibold, "semibold"),
    ("captions.bubble", .semibold, "semibold"), ("calendar", .semibold, "semibold"),
    ("speaker.wave.2.fill", .semibold, "semibold"), ("mic.fill", .semibold, "semibold"), ("lock.iphone", .semibold, "semibold"),
    ("photo.on.rectangle", .semibold, "semibold"), ("pause.fill", .bold, "bold"), ("checkmark", .bold, "bold"),
    ("scissors", .medium, "medium"), ("captions.bubble", .medium, "medium"), ("photo.on.rectangle", .medium, "medium"),
    ("square.and.arrow.up", .medium, "medium"), ("text.document", .medium, "medium"), ("gearshape", .regular, "regular"),
    ("plus", .semibold, "semibold"), ("cellularbars", .semibold, "semibold"), ("wifi", .semibold, "semibold"),
    ("battery.100", .regular, "regular"), ("person.fill", .regular, "regular"),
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
