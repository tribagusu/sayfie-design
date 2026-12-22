// Checks that every SF Symbol the onboarding-video mockups use exists, and renders each as a white PNG (128 pt, 2x) for the HTML mockups to use as a CSS mask.
// Run: swift design/onboarding-video/mockup/symbols.swift   (writes assets/symbols/<name>-<weight>.png and symbols.json)
import AppKit

let here = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
let out = here.appendingPathComponent("assets/symbols")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

let W: [String: NSFont.Weight] = ["regular": .regular, "medium": .medium, "semibold": .semibold, "bold": .bold]
let wanted: [(String, String)] = [
    ("pause.fill", "bold"), ("checkmark", "bold"), ("play.fill", "bold"), ("xmark", "semibold"), ("xmark", "bold"), ("stop.fill", "bold"),
    ("chevron.up", "semibold"), ("chevron.down", "semibold"), ("chevron.left", "semibold"), ("chevron.right", "semibold"),
    ("arrow.triangle.2.circlepath", "medium"), ("speaker.wave.2", "medium"), ("backward.end", "medium"), ("forward.end", "medium"),
    ("arrow.counterclockwise", "semibold"), ("person.wave.2", "medium"), ("arrow.up.left.and.arrow.down.right", "medium"),
    ("arrow.uturn.backward", "medium"), ("arrow.uturn.forward", "medium"), ("scissors", "medium"), ("captions.bubble", "medium"),
    ("photo", "medium"), ("crop", "medium"), ("photo.on.rectangle.angled", "medium"), ("arrow.down.to.line", "semibold"),
    ("square.and.arrow.up", "semibold"), ("doc.text", "medium"), ("pencil", "medium"), ("film", "semibold"), ("music.note", "medium"), ("waveform", "medium"),
    ("xmark.circle.fill", "semibold"), ("checkmark.circle.fill", "semibold"), ("mic.fill", "medium"), ("mic", "medium"),
    ("textformat.size", "medium"), ("gauge.with.dots.needle.33percent", "medium"), ("circle.lefthalf.filled", "medium"),
    ("circle.grid.2x2.fill", "medium"), ("ellipsis", "bold"),
    ("cellularbars", "semibold"), ("wifi", "semibold"), ("battery.100", "regular"), ("heart", "regular"), ("info.circle", "regular"), ("trash", "regular"),
]
var manifest: [[String: Any]] = []
for (name, wname) in wanted {
    guard let base = NSImage(systemSymbolName: name, accessibilityDescription: nil) else {
        print("MISSING \(name)"); manifest.append(["name": name, "exists": false]); continue
    }
    let config = NSImage.SymbolConfiguration(pointSize: 128, weight: W[wname]!)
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
    print("ok \(name) \(wname)")
}
let json = try JSONSerialization.data(withJSONObject: manifest, options: [.prettyPrinted, .sortedKeys])
try json.write(to: out.appendingPathComponent("symbols.json"))
