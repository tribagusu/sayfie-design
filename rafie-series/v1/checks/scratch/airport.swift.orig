// Original procedural 3D environment for the Rafie series opening: a stylised Sydney airport arrivals hall.
// Real geometry, materials, lights and cameras in Apple SceneKit, rendered offscreen with Metal.
// No airline marks, no real brand signage, no lettering. Fie is NOT in this scene: he is a 2D cutout of the
// generated concept art, composited later in index.html (his chest line is hidden by the foreground carousel).
//
// usage: airport <out-dir> [--draft]   -> airport-scene.scn, plate-a-bg.png, plate-a-fg.png
import AppKit
import SceneKit
import Metal
import CoreImage
import ImageIO
import UniformTypeIdentifiers

func col(_ hex: UInt32, _ a: CGFloat = 1) -> NSColor {
    NSColor(srgbRed: CGFloat((hex >> 16) & 255) / 255, green: CGFloat((hex >> 8) & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: a)
}
func mat(_ c: NSColor, emit: NSColor? = nil, rough: Bool = true) -> SCNMaterial {
    let m = SCNMaterial()
    m.lightingModel = .lambert
    m.diffuse.contents = c
    if let e = emit { m.emission.contents = e }
    m.isDoubleSided = false
    return m
}
func node(_ g: SCNGeometry, _ c: NSColor, _ emit: NSColor? = nil, _ x: CGFloat = 0, _ y: CGFloat = 0, _ z: CGFloat = 0) -> SCNNode {
    g.materials = [mat(c, emit: emit)]
    let n = SCNNode(geometry: g); n.position = SCNVector3(x, y, z); return n
}
func box(_ w: CGFloat, _ h: CGFloat, _ l: CGFloat, r: CGFloat = 0.03, _ c: NSColor, emit: NSColor? = nil, at p: (CGFloat, CGFloat, CGFloat) = (0, 0, 0)) -> SCNNode {
    let b = SCNBox(width: w, height: h, length: l, chamferRadius: min(r, min(w, min(h, l)) / 2 - 0.001))
    b.chamferSegmentCount = 5
    return node(b, c, emit, p.0, p.1, p.2)
}
func cyl(_ r: CGFloat, _ h: CGFloat, _ c: NSColor, at p: (CGFloat, CGFloat, CGFloat) = (0, 0, 0)) -> SCNNode {
    let g = SCNCylinder(radius: r, height: h); g.radialSegmentCount = 48
    return node(g, c, nil, p.0, p.1, p.2)
}
func gradientImage(_ w: Int, _ h: Int, stops: [(CGFloat, UInt32)]) -> CGImage {
    let cs = CGColorSpace(name: CGColorSpace.sRGB)!
    let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    let g = CGGradient(colorsSpace: cs, colors: stops.map { col($0.1).cgColor } as CFArray, locations: stops.map { $0.0 })!
    ctx.drawLinearGradient(g, start: CGPoint(x: 0, y: CGFloat(h)), end: CGPoint(x: 0, y: 0), options: [])
    return ctx.makeImage()!
}
func tileImage(base: UInt32, line: UInt32, n: Int = 4, size: Int = 512) -> CGImage {
    let cs = CGColorSpace(name: CGColorSpace.sRGB)!
    let ctx = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.setFillColor(col(base).cgColor); ctx.fill(CGRect(x: 0, y: 0, width: size, height: size))
    ctx.setStrokeColor(col(line).cgColor); ctx.setLineWidth(6)
    let step = CGFloat(size) / CGFloat(n)
    for i in 0...n { let p = CGFloat(i) * step
        ctx.move(to: CGPoint(x: p, y: 0)); ctx.addLine(to: CGPoint(x: p, y: CGFloat(size)))
        ctx.move(to: CGPoint(x: 0, y: p)); ctx.addLine(to: CGPoint(x: CGFloat(size), y: p)) }
    ctx.strokePath()
    return ctx.makeImage()!
}

// MARK: palette (also documented in design-notes.md)
let cobalt = col(0x2640C9), cobaltLight = col(0x3A57E3), night = col(0x120F4A), plum = col(0x2A1763), plumDeep = col(0x1B0F46)
let teal = col(0x0B6470), tealPillar = col(0x1795A0), saffron = col(0xF0B449), ink = col(0x1A1300), lilac = col(0xE9E4FA)

let bg = SCNNode(); bg.name = "bg"       // everything behind Fie
let fg = SCNNode(); fg.name = "fg"       // carousel in front of Fie
let scene = SCNScene()
scene.rootNode.addChildNode(bg)

// Floor with large soft tile grid
let floorMat = SCNMaterial(); floorMat.lightingModel = .lambert
floorMat.diffuse.contents = tileImage(base: 0x0B6470, line: 0x0A5560, n: 2)
floorMat.diffuse.wrapS = .repeat; floorMat.diffuse.wrapT = .repeat
floorMat.diffuse.contentsTransform = SCNMatrix4MakeScale(9, 28, 1)
let floor = SCNPlane(width: 18, height: 56); floor.materials = [floorMat]
let floorN = SCNNode(geometry: floor); floorN.eulerAngles.x = -.pi / 2; floorN.position = SCNVector3(-1, 0, -22); bg.addChildNode(floorN)
// saffron guide line in the floor, leading the eye down the hall
bg.addChildNode(box(0.16, 0.01, 50, r: 0.004, saffron.withAlphaComponent(1), at: (-1.0, 0.006, -22)))

// Ceiling and light strips
bg.addChildNode(box(18.4, 0.3, 58, r: 0.02, col(0x4A2FA8), at: (-1, 4.75, -22)))
for x in [-5.5, -2.0, 1.5, 5.0] as [CGFloat] {
    bg.addChildNode(box(0.5, 0.06, 54, r: 0.02, col(0xFFE1A8), emit: col(0xFFD58A), at: (x, 4.57, -22)))
}
for z in stride(from: 3.0, to: -40.0, by: -6.0) {
    bg.addChildNode(box(17.5, 0.35, 0.3, r: 0.05, col(0x2A1763), at: (-1, 4.45, CGFloat(z))))
}
// Left wall: cobalt with raised rounded panels
bg.addChildNode(box(0.3, 5.0, 58, r: 0.02, cobalt, at: (-9.15, 2.5, -22)))
bg.addChildNode(box(18, 5.0, 0.3, r: 0.02, col(0x1B2A9A), at: (-1, 2.5, -41)))
bg.addChildNode(box(5.0, 3.4, 0.2, r: 0.12, col(0xFFC766), emit: col(0xC98A25), at: (-3.5, 1.9, -40.8)))
for z in stride(from: 1.0, to: -40.0, by: -4.0) {
    bg.addChildNode(box(0.18, 3.3, 3.0, r: 0.08, cobaltLight, at: (-8.95, 2.3, CGFloat(z))))
}
bg.addChildNode(box(0.4, 0.5, 58, r: 0.05, night, at: (-8.95, 0.25, -22)))
// Right: floor-to-ceiling glass wall with mullions, dusk sky, apron and an unmarked aircraft
for z in stride(from: 3.0, to: -42.0, by: -3.5) {
    bg.addChildNode(box(0.22, 4.7, 0.22, r: 0.04, plumDeep, at: (7.0, 2.35, CGFloat(z))))
}
bg.addChildNode(box(0.22, 0.25, 58, r: 0.03, plumDeep, at: (7.0, 0.12, -22)))
bg.addChildNode(box(0.22, 0.22, 58, r: 0.03, plumDeep, at: (7.0, 2.6, -22)))
let skyMat = SCNMaterial(); skyMat.lightingModel = .constant
skyMat.diffuse.contents = gradientImage(8, 256, stops: [(0, 0x1E2A9C), (0.40, 0x4B35B5), (0.66, 0x8A45B8), (0.84, 0xE0708A), (0.94, 0xF4985A), (1.0, 0xF6BB57)])
let sky = SCNPlane(width: 90, height: 30); sky.materials = [skyMat]
let skyN = SCNNode(geometry: sky); skyN.position = SCNVector3(26, 9, -18); skyN.eulerAngles.y = -.pi / 2; bg.addChildNode(skyN)
bg.addChildNode(box(60, 0.2, 90, r: 0.0, col(0x14305E), at: (38, -0.1, -18)))  // apron
// aircraft (plain, no livery, no marks)
let plane = SCNNode(); plane.position = SCNVector3(14.5, 0, -15)
let fus = SCNCapsule(capRadius: 1.7, height: 18); fus.materials = [mat(lilac)]
let fusN = SCNNode(geometry: fus); fusN.eulerAngles.x = .pi / 2; fusN.position = SCNVector3(0, 2.6, 0); plane.addChildNode(fusN)
plane.addChildNode(box(1.0, 0.5, 18, r: 0.1, col(0xC9C0EA), at: (0, 1.15, 0)))
let tail = box(0.3, 4.2, 2.8, r: 0.1, col(0x5B3FB5), at: (0, 5.5, 8.2)); tail.eulerAngles.x = -0.35; plane.addChildNode(tail)
for i in 0..<9 { plane.addChildNode(box(0.04, 0.38, 0.5, r: 0.04, col(0x2B2570), at: (-1.7, 2.8, (-6 + CGFloat(i) * 1.5)))) }
bg.addChildNode(plane)

// Pillars: teal columns with saffron collars, rhythm for depth
for z in stride(from: 0.0, to: -40.0, by: -6.5) {
    bg.addChildNode(cyl(0.6, 4.6, tealPillar, at: (-3.2, 2.3, CGFloat(z))))
    bg.addChildNode(cyl(0.64, 0.18, saffron, at: (-3.2, 1.15, CGFloat(z))))
    bg.addChildNode(cyl(0.66, 0.3, night, at: (-3.2, 0.15, CGFloat(z))))
}
// Overhead baggage sign (abstract pictograms only: suitcase + arrow, no words)
let sign = SCNNode(); sign.position = SCNVector3(4.6, 3.05, -4.2); sign.eulerAngles.y = -0.62; sign.scale = SCNVector3(0.74, 0.74, 0.74)
sign.addChildNode(box(3.6, 1.05, 0.2, r: 0.1, saffron.withAlphaComponent(1), emit: col(0x6B4B12)))
sign.addChildNode(box(0.07, 0.9, 0.07, r: 0.02, ink, at: (-1.4, 0.95, 0)))
sign.addChildNode(box(0.07, 0.9, 0.07, r: 0.02, ink, at: (1.4, 0.95, 0)))
let sc = SCNNode(); sc.position = SCNVector3(-1.05, 0, 0.12)
sc.addChildNode(box(0.5, 0.48, 0.05, r: 0.07, ink, at: (0, -0.04, 0)))
sc.addChildNode(box(0.22, 0.05, 0.05, r: 0.02, ink, at: (0, 0.27, 0)))
sc.addChildNode(box(0.07, 0.14, 0.05, r: 0.02, ink, at: (-0.1, 0.22, 0)))
sc.addChildNode(box(0.07, 0.14, 0.05, r: 0.02, ink, at: (0.1, 0.22, 0)))
sign.addChildNode(sc)
let arrow = NSBezierPath()
arrow.move(to: CGPoint(x: -0.45, y: 0.12)); arrow.line(to: CGPoint(x: 0.15, y: 0.12)); arrow.line(to: CGPoint(x: 0.15, y: 0.3))
arrow.line(to: CGPoint(x: 0.6, y: 0.0)); arrow.line(to: CGPoint(x: 0.15, y: -0.3)); arrow.line(to: CGPoint(x: 0.15, y: -0.12))
arrow.line(to: CGPoint(x: -0.45, y: -0.12)); arrow.close()
let arrowShape = SCNShape(path: arrow, extrusionDepth: 0.05); arrowShape.chamferRadius = 0.02
let arrowN = node(arrowShape, ink, nil, 0.55, 0, 0.12); sign.addChildNode(arrowN)
bg.addChildNode(sign)
// Mid-ground trolley rank against the left wall
for i in 0..<3 {
    let t = SCNNode(); t.position = SCNVector3(-5.6, 0, CGFloat(-2.0 - Double(i) * 0.9)); t.eulerAngles.y = 0.2
    t.addChildNode(box(0.7, 0.05, 1.0, r: 0.02, col(0x9AA3D6), at: (0, 0.2, 0)))
    t.addChildNode(box(0.7, 0.05, 0.05, r: 0.02, col(0x9AA3D6), at: (0, 0.9, -0.5)))
    for sx in [-0.33, 0.33] as [CGFloat] { t.addChildNode(box(0.04, 0.7, 0.04, r: 0.01, col(0x9AA3D6), at: (sx, 0.55, -0.5))) }
    t.addChildNode(box(0.76, 0.07, 0.07, r: 0.03, saffron.withAlphaComponent(1), at: (0, 1.0, -0.52)))
    for sx in [-0.3, 0.3] as [CGFloat] { for sz in [-0.4, 0.4] as [CGFloat] { t.addChildNode(cyl(0.08, 0.05, ink, at: (sx, 0.08, sz))) } }
    bg.addChildNode(t)
}
// Distant travellers: faceless chunky silhouettes, atmospheric, heavily fogged
func traveller(_ x: CGFloat, _ z: CGFloat, _ body: UInt32, _ skin: UInt32) -> SCNNode {
    let n = SCNNode(); n.position = SCNVector3(x, 0, z)
    let b = SCNCapsule(capRadius: 0.26, height: 1.2); b.materials = [mat(col(body))]
    n.addChildNode(node(b, col(body), nil, 0, 0.95, 0))
    n.addChildNode(node(SCNSphere(radius: 0.2), col(skin), nil, 0, 1.75, 0))
    n.addChildNode(box(0.45, 0.6, 0.25, r: 0.08, col(0x3A57E3), at: (0.5, 0.35, 0.1)))
    return n
}

// Foreground baggage carousel: slab, saffron rim, suitcases (rendered in a separate pass so it can sit in front of Fie)
func suitcase(_ c: UInt32, _ w: CGFloat, _ h: CGFloat, _ d: CGFloat, ry: CGFloat) -> SCNNode {
    let s = SCNNode()
    s.addChildNode(box(w, h, d, r: 0.07, col(c), at: (0, h / 2, 0)))
    s.addChildNode(box(w + 0.01, 0.06, d + 0.01, r: 0.02, col(0x1A1300, 0.35), at: (0, h * 0.3, 0)))
    s.addChildNode(box(w + 0.01, 0.06, d + 0.01, r: 0.02, col(0x1A1300, 0.35), at: (0, h * 0.7, 0)))
    s.addChildNode(box(w * 0.3, 0.045, 0.04, r: 0.02, col(0x1A1300), at: (0, h + 0.03, 0)))
    s.eulerAngles.y = ry
    return s
}
let carousel = SCNNode()
carousel.addChildNode(box(9.0, 0.7, 2.6, r: 0.1, col(0x1C1242), at: (0.6, 0.35, 3.9)))            // plinth
carousel.addChildNode(box(9.0, 0.12, 0.34, r: 0.05, saffron.withAlphaComponent(1), at: (0.6, 0.76, 2.72)))  // far rim, safety saffron
carousel.addChildNode(box(8.4, 0.1, 1.9, r: 0.04, col(0x2C2060), at: (0.6, 0.72, 3.95)))           // belt
for i in 0..<14 { carousel.addChildNode(box(0.06, 0.012, 1.8, r: 0.004, col(0x3C2E7C), at: (-3.4 + CGFloat(i) * 0.6, 0.78, 3.95))) }
carousel.addChildNode(suitcase(0x1FB8A6, 0.46, 0.42, 0.26, ry: -0.5).with(pos: (0.62, 0.77, 3.9)))
carousel.addChildNode(suitcase(0x7A4FD0, 0.4, 0.3, 0.24, ry: 0.4).with(pos: (-0.62, 0.77, 4.15)))
fg.addChildNode(carousel)
extension SCNNode { func with(pos: (CGFloat, CGFloat, CGFloat)) -> SCNNode { position = SCNVector3(pos.0, pos.1, pos.2); return self } }

// Lights: warm soft key (front-left), cool cobalt fill, warm window rim, and a few ceiling omnis for pools of light
func light(_ t: SCNLight.LightType, _ c: NSColor, _ i: CGFloat) -> SCNNode { let l = SCNLight(); l.type = t; l.color = c; l.intensity = i; let n = SCNNode(); n.light = l; return n }
let amb = light(.ambient, col(0x8C97E8), 760); scene.rootNode.addChildNode(amb)
let key = light(.directional, col(0xFFE0B0), 900)
key.eulerAngles = SCNVector3(-0.7, -0.55, 0); key.light?.castsShadow = true; key.light?.shadowRadius = 10; key.light?.shadowSampleCount = 12
key.light?.shadowColor = NSColor(white: 0, alpha: 0.4); scene.rootNode.addChildNode(key)
let rim = light(.directional, col(0xFF9A6B), 520); rim.eulerAngles = SCNVector3(-0.25, 1.9, 0); scene.rootNode.addChildNode(rim)
for z in stride(from: 2.0, to: -36.0, by: -7.0) {
    let o = light(.omni, col(0xFFD08A), 650); o.light?.attenuationStartDistance = 2; o.light?.attenuationEndDistance = 11
    o.position = SCNVector3(-1, 4.1, CGFloat(z)); scene.rootNode.addChildNode(o)
}
scene.fogColor = col(0x5B3FB5); scene.fogStartDistance = 12; scene.fogEndDistance = 80; scene.fogDensityExponent = 1.2

// MARK: cameras
func camera(_ name: String, pos: SCNVector3, look: SCNVector3, fov: CGFloat) -> SCNNode {
    let c = SCNCamera(); c.fieldOfView = fov; c.projectionDirection = .vertical; c.zNear = 0.1; c.zFar = 120
    let n = SCNNode(); n.name = name; n.camera = c; n.position = pos
    let target = SCNNode(); target.position = look; scene.rootNode.addChildNode(target)
    n.constraints = [SCNLookAtConstraint(target: target)]
    (n.constraints?.first as? SCNLookAtConstraint)?.isGimbalLockEnabled = true
    scene.rootNode.addChildNode(n); return n
}
let camA = camera("camA", pos: SCNVector3(-2.6, 1.5, 4.5), look: SCNVector3(6.0, 1.45, -8.0), fov: 58)

// MARK: render
let args = CommandLine.arguments
guard args.count >= 2 else { print("usage: airport <out-dir> [--draft]"); exit(1) }
let outDir = URL(fileURLWithPath: args[1])
let draft = args.contains("--draft")
let S: CGFloat = draft ? 1 : 2
guard let device = MTLCreateSystemDefaultDevice() else { print("NO_METAL_DEVICE"); exit(2) }
print("metal device:", device.name, draft ? "(draft)" : "(final, 2x supersampled)")

func write(_ img: CGImage, _ name: String, down to: CGSize? = nil) {
    var out = img
    if let to = to {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: Int(to.width), height: Int(to.height), bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        ctx.interpolationQuality = .high; ctx.draw(img, in: CGRect(origin: .zero, size: to)); out = ctx.makeImage()!
    }
    let d = CGImageDestinationCreateWithURL(outDir.appendingPathComponent(name) as CFURL, UTType.png.identifier as CFString, 1, nil)!
    CGImageDestinationAddImage(d, out, nil)
    print(name, out.width, "x", out.height, CGImageDestinationFinalize(d) ? "ok" : "FAILED")
}
func blur(_ img: CGImage, _ radius: Double) -> CGImage {
    let ci = CIImage(cgImage: img)
    let f = CIFilter(name: "CIGaussianBlur")!
    f.setValue(ci.clampedToExtent(), forKey: kCIInputImageKey); f.setValue(radius, forKey: kCIInputRadiusKey)
    return CIContext().createCGImage(f.outputImage!, from: ci.extent, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)!
}
func render(_ cam: SCNNode, showBG: Bool, showFG: Bool, clear: Bool, dof: Bool) -> CGImage {
    bg.isHidden = !showBG; fg.isHidden = !showFG
    fg.removeFromParentNode(); fg.position = SCNVector3(0, -1.55, -6.4); cam.addChildNode(fg)
    cam.camera?.screenSpaceAmbientOcclusionIntensity = 1.2
    cam.camera?.screenSpaceAmbientOcclusionRadius = 0.6
    cam.camera?.screenSpaceAmbientOcclusionBias = 0.02
    scene.background.contents = clear ? NSColor.clear : col(0x2A1B78)
    scene.fogColor = clear ? NSColor.clear : col(0x5B3FB5)
    cam.camera?.wantsDepthOfField = dof
    cam.camera?.focusDistance = 16; cam.camera?.fStop = 2.2; cam.camera?.focalLength = 28; cam.camera?.apertureBladeCount = 6
    let r = SCNRenderer(device: device, options: nil); r.scene = scene; r.pointOfView = cam
    r.autoenablesDefaultLighting = false
    let im = r.snapshot(atTime: 0, with: CGSize(width: 1080 * S, height: 1920 * S), antialiasingMode: .multisampling4X)
    return im.cgImage(forProposedRect: nil, context: nil, hints: nil)!
}
let target = CGSize(width: 1080, height: 1920)
for (cam, tag) in [(camA, "a")] {
    // bg is softened (Fie is the focus plane); the foreground carousel is softened less. Blur radius is in 2x pixels.
    write(blur(render(cam, showBG: true, showFG: false, clear: false, dof: false), 2.4 * Double(S)), "plate-\(tag)-bg.png", down: target)
    write(blur(render(cam, showBG: false, showFG: true, clear: true, dof: false), 1.1 * Double(S)), "plate-\(tag)-fg.png", down: target)
}
fg.removeFromParentNode(); scene.rootNode.addChildNode(fg); fg.position = SCNVector3(0.0, 0.0, 0.0)
bg.isHidden = false; fg.isHidden = false
scene.background.contents = col(0x2A1B78)
let ok = scene.write(to: outDir.appendingPathComponent("airport-scene.scn"), options: nil, delegate: nil, progressHandler: nil)
print("airport-scene.scn", ok ? "ok" : "FAILED")
