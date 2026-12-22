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

    // ---------------------------------------------------------------- hair v2 sheets

    /// tag on a panel (top-left)
    static func tag(_ ctx: CGContext, _ s: String, x: CGFloat, y: CGFloat, canvasH: Int, hex: String = "#FFF4DC") {
        fill(ctx, "#0A1F52", x: x + 10, y: y + 10, w: CGFloat(s.count) * 15.5 + 26, h: 40, canvasH: canvasH, radius: 10, alpha: 0.82)
        text(ctx, s, x: x + 22, y: y + 18, size: 24, hex: hex, canvasH: canvasH, kern: 1.2)
    }

    /// OLD HAIR row above NEW HAIR row, same four cameras
    static func hairComparison(old: [CGImage], new: [CGImage], labels: [String]) -> CGImage {
        let n = old.count, pw = old[0].width, ph = old[0].height
        let pad = 24, top = 150, rowLab = 70, foot = 190
        let W = n * pw + (n + 1) * pad, H = top + 2 * (rowLab + ph) + pad + foot
        let ctx = context(W, H)
        fill(ctx, "#0A1F52", x: 0, y: 0, w: CGFloat(W), h: CGFloat(H), canvasH: H)
        text(ctx, "HAIR ONLY: OLD HAIR (v1) VS NEW HAIR (v2)", x: CGFloat(pad), y: 28, size: 54, hex: "#FFF4DC", canvasH: H, kern: 2)
        text(ctx, "Same model, same four cameras, same lights, same neutral pose. Only the hair node differs. Face, glasses, hoodie and rig are not changed.", x: CGFloat(pad), y: 100, size: 26, hex: "#B8CBEE", bold: false, canvasH: H)
        for (r, (title, hex, imgs)) in [("OLD HAIR (v1, previous version: chunky tufts, cap-like)", "#B8CBEE", old),
                                         ("NEW HAIR (v2: swept up and back, broad quiff, integrated lobes)", "#F6A91E", new)].enumerated() {
            let y0 = top + r * (rowLab + ph + pad)
            text(ctx, title, x: CGFloat(pad), y: CGFloat(y0 + 8), size: 40, hex: hex, canvasH: H, kern: 2)
            for i in 0..<n {
                let x = pad + i * (pw + pad)
                fill(ctx, "#071A4A", x: CGFloat(x - 5), y: CGFloat(y0 + rowLab - 5), w: CGFloat(pw + 10), h: CGFloat(ph + 10), canvasH: H, radius: 14)
                draw(ctx, imgs[i], x: CGFloat(x), y: CGFloat(y0 + rowLab), w: CGFloat(pw), h: CGFloat(ph), canvasH: H)
                tag(ctx, (r == 0 ? "OLD " : "NEW ") + labels[i], x: CGFloat(x), y: CGFloat(y0 + rowLab), canvasH: H, hex: hex)
            }
        }
        let fy = top + 2 * (rowLab + ph + pad) + 6
        text(ctx, "What changed in the geometry: the old hair was a bowl of ~30 separate round-cone tufts with a dangling fringe. The new hair is one SDF surface: a squared dome, tight at the sides and low at the back, a raised front crest that rolls back over the crown, four shallow curved valleys that converge on a crown whorl, and a clean broad hairline with angled temples and a tapered nape. Matte near-black brown.", x: CGFloat(pad), y: CGFloat(fy), size: 25, hex: "#D8E4FA", bold: false, canvasH: H, maxWidth: CGFloat(W - 2 * pad))
        return ctx.makeImage()!
    }

    /// supplied hairstyle reference crops (top row) over new renders at matching angles (bottom row)
    static func silhouetteCheck(ref: [CGImage], new: [CGImage], labels: [String]) -> CGImage {
        let n = ref.count, pw = 560, ph = 656
        let pad = 24, top = 150, rowLab = 70, foot = 130
        let W = n * pw + (n + 1) * pad, H = top + 2 * (rowLab + ph) + pad + foot
        let ctx = context(W, H)
        fill(ctx, "#0A1F52", x: 0, y: 0, w: CGFloat(W), h: CGFloat(H), canvasH: H)
        text(ctx, "SILHOUETTE CHECK: SUPPLIED HAIRSTYLE VS NEW HAIR (v2)", x: CGFloat(pad), y: 28, size: 54, hex: "#FFF4DC", canvasH: H, kern: 2)
        text(ctx, "Top row: crops of the supplied reference, hairstyle study only (its face, age, clothes and purple palette are not adopted; its low resolution is enlarged). Bottom row: Rafie with the new hair.", x: CGFloat(pad), y: 100, size: 26, hex: "#B8CBEE", bold: false, canvasH: H)
        for r in 0..<2 {
            let y0 = top + r * (rowLab + ph + pad)
            text(ctx, r == 0 ? "REFERENCE (hairstyle only)" : "NEW HAIR v2 ON RAFIE", x: CGFloat(pad), y: CGFloat(y0 + 8), size: 40, hex: r == 0 ? "#B8CBEE" : "#F6A91E", canvasH: H, kern: 2)
            for i in 0..<n {
                let x = pad + i * (pw + pad)
                fill(ctx, r == 0 ? "#2A2540" : "#071A4A", x: CGFloat(x - 5), y: CGFloat(y0 + rowLab - 5), w: CGFloat(pw + 10), h: CGFloat(ph + 10), canvasH: H, radius: 14)
                let img = r == 0 ? ref[i] : new[i]
                // aspect-fill into the panel
                let s = max(CGFloat(pw) / CGFloat(img.width), CGFloat(ph) / CGFloat(img.height))
                let dw = CGFloat(img.width) * s, dh = CGFloat(img.height) * s
                ctx.saveGState()
                ctx.clip(to: CGRect(x: CGFloat(x), y: CGFloat(H) - CGFloat(y0 + rowLab) - CGFloat(ph), width: CGFloat(pw), height: CGFloat(ph)))
                // new renders are framed wider than the reference crops: scale them to the hair for easier matching
                let k: CGFloat = r == 0 ? 1.0 : 1.0
                draw(ctx, img, x: CGFloat(x) + (CGFloat(pw) - dw * k) / 2, y: CGFloat(y0 + rowLab) + (CGFloat(ph) - dh * k) / 2, w: dw * k, h: dh * k, canvasH: H)
                ctx.restoreGState()
                tag(ctx, labels[i], x: CGFloat(x), y: CGFloat(y0 + rowLab), canvasH: H, hex: r == 0 ? "#B8CBEE" : "#F6A91E")
            }
        }
        return ctx.makeImage()!
    }

    /// six labelled panels in a 3 x 2 grid
    static func turnaround(_ items: [(String, CGImage)]) -> CGImage {
        let cols = 3, rows = (items.count + cols - 1) / cols
        let pw = items[0].1.width, ph = items[0].1.height
        let pad = 24, top = 130, lab = 0, foot = 120
        let W = cols * pw + (cols + 1) * pad, H = top + rows * (ph + pad + lab) + foot
        let ctx = context(W, H)
        fill(ctx, "#0A1F52", x: 0, y: 0, w: CGFloat(W), h: CGFloat(H), canvasH: H)
        text(ctx, "RAFIE HAIR v2 TURNAROUND: FRONT, 3/4, SIDE, BACK, CLOSE PORTRAIT, CROWN", x: CGFloat(pad), y: 28, size: 46, hex: "#FFF4DC", canvasH: H, kern: 2)
        text(ctx, "All six panels are live renders of the same editable model and the same new hair mesh. Neutral face, camera-facing gaze, identical lights.", x: CGFloat(pad), y: 88, size: 25, hex: "#B8CBEE", bold: false, canvasH: H)
        for (i, it) in items.enumerated() {
            let r = i / cols, c = i % cols
            let x = pad + c * (pw + pad), y = top + r * (ph + pad)
            fill(ctx, "#071A4A", x: CGFloat(x - 5), y: CGFloat(y - 5), w: CGFloat(pw + 10), h: CGFloat(ph + 10), canvasH: H, radius: 14)
            draw(ctx, it.1, x: CGFloat(x), y: CGFloat(y), w: CGFloat(pw), h: CGFloat(ph), canvasH: H)
            tag(ctx, it.0, x: CGFloat(x), y: CGFloat(y), canvasH: H, hex: "#F6A91E")
        }
        text(ctx, "Prototype study, not approved, not published. Known gaps outside the hair (face shape, skin shading, hoodie, hands) are unchanged from the parent study.", x: CGFloat(pad), y: CGFloat(H - 70), size: 24, hex: "#B8CBEE", bold: false, canvasH: H)
        return ctx.makeImage()!
    }
}
