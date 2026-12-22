// Compose.swift - lays out labelled comparison and control-state sheets from images rendered by the pipeline (CoreGraphics only).
import AppKit

enum Compose {
    static func loadImage(_ path: String) -> CGImage? {
        guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil) else { return nil }
        return CGImageSourceCreateImageAtIndex(src, 0, nil)
    }

    static func context(_ w: Int, _ h: Int) -> CGContext {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        ctx.interpolationQuality = .high
        return ctx
    }

    /// text with top-left origin coordinates
    static func text(_ ctx: CGContext, _ s: String, x: CGFloat, y: CGFloat, size: CGFloat, hex: String, bold: Bool = true,
                     align: NSTextAlignment = .left, canvasH: Int, kern: CGFloat = 0, maxWidth: CGFloat = 0) {
        let font = NSFont(name: bold ? "AvenirNext-Bold" : "AvenirNext-Medium", size: size) ?? NSFont.systemFont(ofSize: size, weight: bold ? .bold : .medium)
        let para = NSMutableParagraphStyle(); para.alignment = align; para.lineSpacing = size * 0.25
        let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: nsColor(hex), .kern: kern, .paragraphStyle: para]
        let str = NSAttributedString(string: s, attributes: attrs)
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
        if maxWidth > 0 {
            let r = str.boundingRect(with: CGSize(width: maxWidth, height: 2000), options: [.usesLineFragmentOrigin])
            str.draw(with: CGRect(x: x, y: CGFloat(canvasH) - y - r.height, width: maxWidth, height: r.height), options: [.usesLineFragmentOrigin])
        } else {
            let w = str.size().width
            let x0 = align == .center ? x - w / 2 : (align == .right ? x - w : x)
            str.draw(at: CGPoint(x: x0, y: CGFloat(canvasH) - y - size * 0.95))
        }
        NSGraphicsContext.restoreGraphicsState()
    }

    static func fill(_ ctx: CGContext, _ hex: String, x: CGFloat, y: CGFloat, w: CGFloat, h: CGFloat, canvasH: Int, radius: CGFloat = 0, alpha: CGFloat = 1) {
        ctx.setFillColor(nsColor(hex, alpha).cgColor)
        let r = CGRect(x: x, y: CGFloat(canvasH) - y - h, width: w, height: h)
        if radius > 0 { ctx.addPath(CGPath(roundedRect: r, cornerWidth: radius, cornerHeight: radius, transform: nil)); ctx.fillPath() }
        else { ctx.fill(r) }
    }

    static func draw(_ ctx: CGContext, _ img: CGImage, x: CGFloat, y: CGFloat, w: CGFloat, h: CGFloat, canvasH: Int) {
        ctx.draw(img, in: CGRect(x: x, y: CGFloat(canvasH) - y - h, width: w, height: h))
    }

    static func crop(_ img: CGImage, x: Int, y: Int, w: Int, h: Int) -> CGImage { img.cropping(to: CGRect(x: x, y: y, width: w, height: h))! }

    /// IMAGE CONCEPT | 3D RIG STUDY
    static func comparison(concept: CGImage, render: CGImage, notes: [String]) -> CGImage {
        let W = 2400, panelW = 1100, panelH = 1180, top = 150, gap = 60
        let noteH = 40 + notes.count * 52
        let H = top + panelH + 40 + noteH + 30
        let ctx = context(W, H)
        fill(ctx, "#0A1F52", x: 0, y: 0, w: CGFloat(W), h: CGFloat(H), canvasH: H)
        let x0 = (W - 2 * panelW - gap) / 2
        for (i, (label, sub, img)) in [("IMAGE CONCEPT", "generated 2D image, character-sheet v4 (cropped, enlarged 2x, original is low-res)", concept),
                                       ("3D RIG STUDY", "new editable SceneKit model, rendered live, neutral pose, no retouching", render)].enumerated() {
            let px = x0 + i * (panelW + gap)
            text(ctx, label, x: CGFloat(px), y: 22, size: 64, hex: i == 0 ? "#FFF4DC" : "#F6A91E", canvasH: H, kern: 3)
            text(ctx, sub, x: CGFloat(px), y: 100, size: 25, hex: "#B8CBEE", bold: false, canvasH: H)
            fill(ctx, "#071A4A", x: CGFloat(px), y: CGFloat(top), w: CGFloat(panelW), h: CGFloat(panelH), canvasH: H, radius: 20)
            // aspect-fit
            let s = min(CGFloat(panelW) / CGFloat(img.width), CGFloat(panelH) / CGFloat(img.height))
            let dw = CGFloat(img.width) * s, dh = CGFloat(img.height) * s
            draw(ctx, img, x: CGFloat(px) + (CGFloat(panelW) - dw) / 2, y: CGFloat(top) + (CGFloat(panelH) - dh) / 2, w: dw, h: dh, canvasH: H)
        }
        var ny = top + panelH + 36
        for n in notes {
            text(ctx, n, x: CGFloat(x0), y: CGFloat(ny), size: 26, hex: "#D8E4FA", bold: false, canvasH: H, maxWidth: CGFloat(2 * panelW + gap))
            ny += 52
        }
        return ctx.makeImage()!
    }

    /// four labelled states
    static func states(_ items: [(String, CGImage)], caption: String) -> CGImage {
        let n = items.count
        let pw = items[0].1.width, ph = items[0].1.height
        let pad = 24, top = 120, bottom = 110
        let W = n * pw + (n + 1) * pad, H = top + ph + 78 + bottom
        let ctx = context(W, H)
        fill(ctx, "#0A1F52", x: 0, y: 0, w: CGFloat(W), h: CGFloat(H), canvasH: H)
        text(ctx, "FACIAL CONTROLS - SAME MODEL, SAME CAMERA, FOUR RENDERED STATES", x: CGFloat(pad), y: 30, size: 44, hex: "#FFF4DC", canvasH: H, kern: 2)
        for (i, it) in items.enumerated() {
            let x = pad + i * (pw + pad)
            fill(ctx, "#071A4A", x: CGFloat(x - 6), y: CGFloat(top - 6), w: CGFloat(pw + 12), h: CGFloat(ph + 12), canvasH: H, radius: 16)
            draw(ctx, it.1, x: CGFloat(x), y: CGFloat(top), w: CGFloat(pw), h: CGFloat(ph), canvasH: H)
            text(ctx, it.0, x: CGFloat(x + pw / 2), y: CGFloat(top + ph + 22), size: 46, hex: "#F6A91E", align: .center, canvasH: H, kern: 4)
        }
        text(ctx, caption, x: CGFloat(pad), y: CGFloat(top + ph + 90), size: 25, hex: "#B8CBEE", bold: false, canvasH: H, maxWidth: CGFloat(W - 2 * pad))
        return ctx.makeImage()!
    }
}
