// Sheet.swift - composites the character sheet from renders of the same 3D model (CoreGraphics layout only).
import AppKit
import SceneKit
import simd

enum Sheet {
    static let W = 3200, H = 1800

    static func drawText(_ ctx: CGContext, _ s: String, x: CGFloat, y: CGFloat, size: CGFloat, weight: NSFont.Weight,
                         hex: String, kern: CGFloat = 0, align: NSTextAlignment = .left) {
        let font = NSFont(name: weight == .heavy ? "AvenirNext-Heavy" : (weight == .bold ? "AvenirNext-Bold" : "AvenirNext-Medium"), size: size)
            ?? NSFont.systemFont(ofSize: size, weight: weight)
        let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: nsColor(hex), .kern: kern]
        let str = NSAttributedString(string: s, attributes: attrs)
        let w = str.size().width
        let x0 = align == .center ? x - w / 2 : (align == .right ? x - w : x)
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
        str.draw(at: CGPoint(x: x0, y: CGFloat(H) - y - size * 0.8))   // y = top-left based
        NSGraphicsContext.restoreGraphicsState()
    }

    static func rrect(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) -> CGRect {
        CGRect(x: x, y: CGFloat(H) - y - h, width: w, height: h)
    }

    static func compose(figures: [(String, CGImage, CGFloat)], portrait: CGImage, swatches: CGImage, swatchLabels: [(String, CGFloat)],
                        details: [(String, CGImage)]) -> CGImage {
        let cs = CGColorSpace(name: CGColorSpace.sRGB)!
        let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: cs,
                            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        // background: bold navy -> cobalt, teal bloom lower right, flat enough to stay "solid bold"
        let bg = CGGradient(colorsSpace: cs, colors: [nsColor("#0A1F52").cgColor, nsColor("#123C9A").cgColor, nsColor("#1747B8").cgColor] as CFArray, locations: [0, 0.6, 1])!
        ctx.drawLinearGradient(bg, start: CGPoint(x: 0, y: CGFloat(H)), end: CGPoint(x: 0, y: 0), options: [.drawsAfterEndLocation, .drawsBeforeStartLocation])
        let teal = CGGradient(colorsSpace: cs, colors: [nsColor("#0E8FA0", 0.55).cgColor, nsColor("#0E8FA0", 0).cgColor] as CFArray, locations: [0, 1])!
        ctx.drawRadialGradient(teal, startCenter: CGPoint(x: 2400, y: 160), startRadius: 0, endCenter: CGPoint(x: 2400, y: 160), endRadius: 1500, options: [])
        let glow = CGGradient(colorsSpace: cs, colors: [nsColor("#2F6BE0", 0.45).cgColor, nsColor("#2F6BE0", 0).cgColor] as CFArray, locations: [0, 1])!
        ctx.drawRadialGradient(glow, startCenter: CGPoint(x: 1150, y: 900), startRadius: 0, endCenter: CGPoint(x: 1150, y: 900), endRadius: 1300, options: [])

        // title block
        drawText(ctx, "RAFIE / FIE", x: 110, y: 78, size: 150, weight: .heavy, hex: Pal.cream, kern: 2)
        ctx.setFillColor(nsColor(Pal.saffron).cgColor)
        ctx.fill(rrect(114, 262, 240, 10))
        drawText(ctx, "CLAUDE CHARACTER STUDY", x: 112, y: 292, size: 50, weight: .bold, hex: Pal.saffron, kern: 7)

        // turnaround panel
        let panelX: CGFloat = 70, panelY: CGFloat = 400, panelW: CGFloat = 2190, panelH: CGFloat = 1180
        ctx.setFillColor(nsColor("#071A4A", 0.42).cgColor)
        let pr = CGPath(roundedRect: rrect(panelX, panelY, panelW, panelH), cornerWidth: 34, cornerHeight: 34, transform: nil)
        ctx.addPath(pr); ctx.fillPath()
        let colW = panelW / CGFloat(figures.count)
        for (i, f) in figures.enumerated() {
            let cx = panelX + colW * (CGFloat(i) + 0.5)
            let ih = CGFloat(f.1.height), iw = CGFloat(f.1.width)
            let scale: CGFloat = 1090.0 / ih
            let dw = iw * scale, dh = ih * scale
            let top = panelY + 14
            // soft ground shadow
            let feetY = top + dh * f.2
            ctx.saveGState()
            let sg = CGGradient(colorsSpace: cs, colors: [nsColor("#02102E", 0.55).cgColor, nsColor("#02102E", 0).cgColor] as CFArray, locations: [0, 1])!
            ctx.translateBy(x: cx, y: CGFloat(H) - feetY)
            ctx.scaleBy(x: 1, y: 0.16)
            ctx.drawRadialGradient(sg, startCenter: .zero, startRadius: 0, endCenter: .zero, endRadius: 250, options: [])
            ctx.restoreGState()
            ctx.draw(f.1, in: rrect(cx - dw / 2, top, dw, dh))
            drawText(ctx, f.0, x: cx, y: panelY + panelH - 66, size: 44, weight: .bold, hex: Pal.cream, kern: 6, align: .center)
        }

        // portrait panel
        let ptx: CGFloat = 2330, pty: CGFloat = 70, ptw: CGFloat = 800, pth: CGFloat = 930
        ctx.saveGState()
        ctx.addPath(CGPath(roundedRect: rrect(ptx, pty, ptw, pth), cornerWidth: 40, cornerHeight: 40, transform: nil))
        ctx.clip()
        let pa = CGFloat(portrait.width) / CGFloat(portrait.height)
        var dw = ptw, dh = ptw / pa
        if dh < pth { dh = pth; dw = pth * pa }
        ctx.draw(portrait, in: rrect(ptx + (ptw - dw) / 2, pty + (pth - dh) / 2, dw, dh))
        ctx.restoreGState()
        drawText(ctx, "PORTRAIT", x: ptx + 36, y: pty + 30, size: 34, weight: .bold, hex: Pal.cream, kern: 6)

        // swatch panel
        let sx: CGFloat = 2330, sy: CGFloat = 1030, sw: CGFloat = 800, sh: CGFloat = 550
        ctx.setFillColor(nsColor("#071A4A", 0.55).cgColor)
        ctx.addPath(CGPath(roundedRect: rrect(sx, sy, sw, sh), cornerWidth: 34, cornerHeight: 34, transform: nil)); ctx.fillPath()
        drawText(ctx, "MATERIALS  (rendered on the model's real shaders)", x: sx + 34, y: sy + 28, size: 25, weight: .bold, hex: Pal.saffron, kern: 2)
        let sa = CGFloat(swatches.width) / CGFloat(swatches.height)
        let sdw = sw - 40, sdh = sdw / sa
        ctx.draw(swatches, in: rrect(sx + 20, sy + 80, sdw, sdh))
        for (name, fx) in swatchLabels {
            drawText(ctx, name, x: sx + 20 + sdw * fx, y: sy + 80 + sdh + 6, size: 16, weight: .bold, hex: Pal.cream, kern: 0.5, align: .center)
        }
        // detail strip
        let dwid: CGFloat = (sw - 40 - 20) / 3
        for (i, d) in details.enumerated() {
            let x = sx + 20 + CGFloat(i) * (dwid + 10)
            let y = sy + 80 + sdh + 52
            let hh: CGFloat = sh - (80 + sdh + 52) - 14
            ctx.saveGState()
            ctx.addPath(CGPath(roundedRect: rrect(x, y, dwid, hh), cornerWidth: 16, cornerHeight: 16, transform: nil)); ctx.clip()
            let a = CGFloat(d.1.width) / CGFloat(d.1.height)
            var w = dwid, h = dwid / a
            if h < hh { h = hh; w = hh * a }
            ctx.draw(d.1, in: rrect(x + (dwid - w) / 2, y + (hh - h) / 2, w, h))
            ctx.restoreGState()
            drawText(ctx, d.0, x: x + 12, y: y + hh - 34, size: 20, weight: .bold, hex: Pal.cream, kern: 2)
        }

        // footer
        drawText(ctx, "Procedural SceneKit model - same geometry in all views. Static pose: not rigged, no expression set, no animation.", x: 110, y: 1680, size: 28, weight: .medium, hex: "#BFD2F6")
        drawText(ctx, "Gray hoodie, black shorts, sandals, dark glasses, thin brows, backpack. Wardrobe locked to the founder direction.", x: 110, y: 1722, size: 28, weight: .medium, hex: "#BFD2F6")
        return ctx.makeImage()!
    }
}
