// SDF.swift - signed distance field primitives and operators used to sculpt Rafie.
// All shapes are built as smooth implicit solids, then polygonized by Mesher.swift.
import Foundation
import simd

typealias V3 = SIMD3<Float>
typealias V2 = SIMD2<Float>
typealias SDF = (V3) -> Float

@inline(__always) func clampf(_ x: Float, _ a: Float, _ b: Float) -> Float { min(max(x, a), b) }
@inline(__always) func mixf(_ a: Float, _ b: Float, _ t: Float) -> Float { a + (b - a) * t }
@inline(__always) func mix3(_ a: V3, _ b: V3, _ t: Float) -> V3 { a + (b - a) * t }
@inline(__always) func sstep(_ e0: Float, _ e1: Float, _ x: Float) -> Float {
    let t = clampf((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)
}
@inline(__always) func sgn(_ x: Float) -> Float { x > 0 ? 1 : (x < 0 ? -1 : 0) }
@inline(__always) func len(_ v: V3) -> Float { simd_length(v) }
@inline(__always) func norm(_ v: V3) -> V3 { simd_normalize(v) }
@inline(__always) func dot3(_ a: V3, _ b: V3) -> Float { simd_dot(a, b) }
@inline(__always) func cross3(_ a: V3, _ b: V3) -> V3 { simd_cross(a, b) }

// MARK: - Smooth boolean operators

/// Polynomial smooth minimum (smooth union). k is blend radius.
@inline(__always) func smin(_ a: Float, _ b: Float, _ k: Float) -> Float {
    if k <= 0 { return min(a, b) }
    let h = max(k - abs(a - b), 0) / k
    return min(a, b) - h * h * k * 0.25
}
/// Smooth maximum (smooth intersection).
@inline(__always) func smax(_ a: Float, _ b: Float, _ k: Float) -> Float { -smin(-a, -b, k) }
/// Smooth subtraction: a minus b.
@inline(__always) func ssub(_ a: Float, _ b: Float, _ k: Float) -> Float { smax(a, -b, k) }

// MARK: - Rotation helpers

func rotX(_ a: Float) -> simd_float3x3 {
    let c = cos(a), s = sin(a)
    return simd_float3x3(columns: (V3(1, 0, 0), V3(0, c, s), V3(0, -s, c)))
}
func rotY(_ a: Float) -> simd_float3x3 {
    let c = cos(a), s = sin(a)
    return simd_float3x3(columns: (V3(c, 0, -s), V3(0, 1, 0), V3(s, 0, c)))
}
func rotZ(_ a: Float) -> simd_float3x3 {
    let c = cos(a), s = sin(a)
    return simd_float3x3(columns: (V3(c, s, 0), V3(-s, c, 0), V3(0, 0, 1)))
}

/// A local coordinate frame (origin + orthonormal axes). local(p) maps world -> local.
struct Frame {
    var origin: V3
    var basis: simd_float3x3   // columns = local x, y, z axes expressed in parent space
    init(origin: V3 = .zero, basis: simd_float3x3 = matrix_identity_float3x3) {
        self.origin = origin; self.basis = basis
    }
    /// Build a frame from a primary "up" axis (local +y) and a hint for local +z.
    init(origin: V3, y: V3, zHint: V3) {
        let yy = norm(y)
        var zz = zHint - yy * dot3(zHint, yy)
        if len(zz) < 1e-5 { zz = V3(0, 0, 1) }
        zz = norm(zz)
        let xx = norm(cross3(yy, zz))
        self.origin = origin
        self.basis = simd_float3x3(columns: (xx, yy, zz))
    }
    @inline(__always) func local(_ p: V3) -> V3 { basis.transpose * (p - origin) }
    @inline(__always) func world(_ q: V3) -> V3 { basis * q + origin }
    @inline(__always) func worldDir(_ d: V3) -> V3 { basis * d }
}

// MARK: - Primitives (iq style)

@inline(__always) func sdSphere(_ p: V3, _ c: V3, _ r: Float) -> Float { len(p - c) - r }

/// Approximate ellipsoid distance (bound), good for sculpting.
@inline(__always) func sdEllipsoid(_ p: V3, _ c: V3, _ r: V3) -> Float {
    let q = p - c
    let k0 = len(q / r)
    let k1 = len(q / (r * r))
    if k1 < 1e-9 { return -min(r.x, min(r.y, r.z)) }
    return k0 * (k0 - 1) / k1
}

@inline(__always) func sdCapsule(_ p: V3, _ a: V3, _ b: V3, _ r: Float) -> Float {
    let pa = p - a, ba = b - a
    let h = clampf(dot3(pa, ba) / dot3(ba, ba), 0, 1)
    return len(pa - ba * h) - r
}

/// Cone with rounded ends, radius r1 at a and r2 at b.
@inline(__always) func sdRoundCone(_ p: V3, _ a: V3, _ b: V3, _ r1: Float, _ r2: Float) -> Float {
    let ba = b - a
    let l2 = dot3(ba, ba)
    let rr = r1 - r2
    let a2 = l2 - rr * rr
    let il2 = 1.0 / l2
    let pa = p - a
    let y = dot3(pa, ba)
    let z = y - l2
    let xv = pa * l2 - ba * y
    let x2 = dot3(xv, xv)
    let y2 = y * y * l2
    let z2 = z * z * l2
    let k = sgn(rr) * rr * rr * x2
    if sgn(z) * a2 * z2 > k { return sqrt(x2 + z2) * il2 - r2 }
    if sgn(y) * a2 * y2 < k { return sqrt(x2 + y2) * il2 - r1 }
    return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1
}

/// Rounded box in local coordinates (centered at origin), half extents b, rounding r.
@inline(__always) func sdRoundBox(_ q0: V3, _ b: V3, _ r: Float) -> Float {
    let q = simd_abs(q0) - b + V3(repeating: r)
    let outside = len(simd_max(q, V3(repeating: 0)))
    let inside = min(max(q.x, max(q.y, q.z)), 0)
    return outside + inside - r
}

/// Torus in local coordinates, ring in the xz plane.
@inline(__always) func sdTorus(_ p: V3, _ R: Float, _ r: Float) -> Float {
    let q = V2(len(V3(p.x, 0, p.z)) - R, p.y)
    return simd_length(q) - r
}

/// Smooth tube through a list of points with per-point radius (chain of round cones).
func sdChain(_ p: V3, _ pts: [V3], _ radii: [Float], _ k: Float = 0) -> Float {
    var d: Float = 1e9
    for i in 0..<(pts.count - 1) {
        let s = sdRoundCone(p, pts[i], pts[i + 1], radii[i], radii[i + 1])
        d = k > 0 ? smin(d, s, k) : min(d, s)
    }
    return d
}

// MARK: - Curves

/// Catmull-Rom interpolation through control points, returning n samples.
func catmullRom(_ pts: [V3], samples n: Int) -> [V3] {
    guard pts.count >= 2 else { return pts }
    var out: [V3] = []
    let segs = pts.count - 1
    for s in 0..<n {
        let t = Float(s) / Float(n - 1) * Float(segs)
        let i = min(Int(t), segs - 1)
        let u = t - Float(i)
        let p0 = pts[max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[min(i + 2, pts.count - 1)]
        let u2 = u * u, u3 = u2 * u
        let a = p1 * 2
        let b = (p2 - p0) * u
        let c = (p0 * 2 - p1 * 5 + p2 * 4 - p3) * u2
        let d = (p1 * 3 - p0 - p2 * 3 + p3) * u3
        out.append((a + b + c + d) * 0.5)
    }
    return out
}

// MARK: - Field utilities

@inline(__always) func gradient(_ f: SDF, _ p: V3, _ e: Float) -> V3 {
    // tetrahedral 4-tap gradient
    let k0 = V3(1, -1, -1), k1 = V3(-1, -1, 1), k2 = V3(-1, 1, -1), k3 = V3(1, 1, 1)
    let g = k0 * f(p + k0 * e) + k1 * f(p + k1 * e) + k2 * f(p + k2 * e) + k3 * f(p + k3 * e)
    return g / (4 * e)
}

/// Move point p onto the iso-surface f = offset.
func snapToSurface(_ f: SDF, _ p0: V3, offset: Float = 0, iterations: Int = 24) -> V3 {
    var p = p0
    for _ in 0..<iterations {
        let d = f(p) - offset
        if abs(d) < 1e-5 { break }
        let g = gradient(f, p, 0.002)
        let gg = dot3(g, g)
        if gg < 1e-10 { break }
        p -= g * (d / gg) * 0.9
    }
    return p
}

/// March along a ray until hitting the surface. Returns hit point and outward normal.
func rayHit(_ f: SDF, origin: V3, dir: V3, maxDist: Float = 4) -> (V3, V3)? {
    var t: Float = 0
    for _ in 0..<512 {
        let p = origin + dir * t
        let d = f(p)
        if d < 1e-5 {
            let n = norm(gradient(f, p, 0.0015))
            return (p, n)
        }
        t += max(d * 0.7, 1e-4)
        if t > maxDist { return nil }
    }
    return nil
}
