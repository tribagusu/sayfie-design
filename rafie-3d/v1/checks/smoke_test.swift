// Smoke test: confirms offscreen SceneKit + Metal rendering works on this machine.
import AppKit
import SceneKit
import Metal
import ImageIO
import UniformTypeIdentifiers

let scene = SCNScene()
let sphere = SCNNode(geometry: SCNSphere(radius: 1))
sphere.geometry?.firstMaterial?.diffuse.contents = NSColor.systemOrange
scene.rootNode.addChildNode(sphere)
let cam = SCNNode()
cam.camera = SCNCamera()
cam.position = SCNVector3(0, 0, 5)
scene.rootNode.addChildNode(cam)
let light = SCNNode()
light.light = SCNLight()
light.light?.type = .directional
light.eulerAngles = SCNVector3(-0.6, -0.4, 0)
scene.rootNode.addChildNode(light)

guard let device = MTLCreateSystemDefaultDevice() else { print("NO_METAL_DEVICE"); exit(2) }
print("metal device:", device.name)
let r = SCNRenderer(device: device, options: nil)
r.scene = scene
r.pointOfView = cam
let img = r.snapshot(atTime: 0, with: CGSize(width: 320, height: 240), antialiasingMode: .multisampling4X)
guard let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("NO_CGIMAGE"); exit(3) }
print("snapshot px:", cg.width, cg.height)
let out = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "smoke.png")
let dest = CGImageDestinationCreateWithURL(out as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, cg, nil)
print("write ok:", CGImageDestinationFinalize(dest))
