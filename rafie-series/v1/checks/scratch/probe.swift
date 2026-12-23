import Foundation; import CoreGraphics; import ImageIO
func load(_ p: String) -> (Int, Int, [UInt8]) { let s = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!; let i = CGImageSourceCreateImageAtIndex(s, 0, nil)!; var px = [UInt8](repeating: 0, count: i.width*i.height*4); let c = CGContext(data: &px, width: i.width, height: i.height, bitsPerComponent: 8, bytesPerRow: i.width*4, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!; c.draw(i, in: CGRect(x:0,y:0,width:i.width,height:i.height)); return (i.width, i.height, px) }
let (w,_,a) = load(CommandLine.arguments[1]); let (_,_,b) = load(CommandLine.arguments[2])
var n = 0
for y in 0..<1920 { for x in 0..<w { let i = (y*w+x)*4; let r = Double(a[i])/255, g = Double(a[i+1])/255, bl = Double(a[i+2])/255; let mx = max(r,g,bl), mn = min(r,g,bl), d = mx-mn; if mx < 0.2 || d/mx < 0.2 { continue }
  var h: Double; if mx == r { h = 60*(((g-bl)/d).truncatingRemainder(dividingBy: 6)) } else if mx == g { h = 60*((bl-r)/d+2) } else { h = 60*((r-g)/d+4) }; if h < 0 { h += 360 }
  if h >= 248 && h <= 335 && n < 6 && y > 700 && y < 1100 { n += 1; print("x\(x) y\(y) chrome rgb \(a[i]),\(a[i+1]),\(a[i+2]) hue \(Int(h))  plate rgb \(b[i]),\(b[i+1]),\(b[i+2])") } } }
