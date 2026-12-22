// Mesher.swift - turns signed distance fields into smooth triangle meshes (naive surface nets
// with vertex projection onto the exact iso-surface and analytic-gradient normals), and wraps
// mesh data as SceneKit geometry.
import Foundation
import SceneKit
import simd

struct Mesh {
    var positions: [V3] = []
    var normals: [V3] = []
    var uvs: [V2] = []
    var indices: [UInt32] = []

    var triangleCount: Int { indices.count / 3 }

    mutating func append(_ other: Mesh) {
        let base = UInt32(positions.count)
        positions += other.positions
        normals += other.normals
        if !other.uvs.isEmpty || !uvs.isEmpty {
            if uvs.count < positions.count - other.positions.count {
                uvs += Array(repeating: V2(0, 0), count: positions.count - other.positions.count - uvs.count)
            }
            uvs += other.uvs.isEmpty ? Array(repeating: V2(0, 0), count: other.positions.count) : other.uvs
        }
        indices += other.indices.map { $0 + base }
    }
}

enum Mesher {
    /// Polygonize f < 0 (inside) within [lo, hi] at cell size h.
    static func polygonize(_ f: SDF, lo: V3, hi: V3, h: Float, label: String = "") -> Mesh {
        let t0 = Date()
        let nx = Int(((hi.x - lo.x) / h).rounded(.up)) + 1
        let ny = Int(((hi.y - lo.y) / h).rounded(.up)) + 1
        let nz = Int(((hi.z - lo.z) / h).rounded(.up)) + 1
        let count = nx * ny * nz
        var vals = [Float](repeating: 1, count: count)

        // 1. Sample the field. Coarse block culling: skip 8^3 blocks far from the surface.
        let B = 8
        let bx = (nx + B - 1) / B, by = (ny + B - 1) / B, bz = (nz + B - 1) / B
        let blockHalfDiag = Float(B) * h * 0.8660254 + h
        vals.withUnsafeMutableBufferPointer { buf in
            let base = buf.baseAddress!
            DispatchQueue.concurrentPerform(iterations: bz * by) { job in
                let kb = job / by, jb = job % by
                for ib in 0..<bx {
                    let i0 = ib * B, j0 = jb * B, k0 = kb * B
                    let i1 = min(i0 + B, nx), j1 = min(j0 + B, ny), k1 = min(k0 + B, nz)
                    let c = lo + V3(Float(i0 + i1 - 1) * 0.5, Float(j0 + j1 - 1) * 0.5, Float(k0 + k1 - 1) * 0.5) * h
                    let dc = f(c)
                    if abs(dc) > blockHalfDiag * 1.6 {
                        let fill: Float = dc > 0 ? 1 : -1
                        for k in k0..<k1 { for j in j0..<j1 { for i in i0..<i1 { base[(k * ny + j) * nx + i] = fill } } }
                        continue
                    }
                    for k in k0..<k1 {
                        for j in j0..<j1 {
                            for i in i0..<i1 {
                                base[(k * ny + j) * nx + i] = f(lo + V3(Float(i), Float(j), Float(k)) * h)
                            }
                        }
                    }
                }
            }
        }

        // 2. One vertex per surface-crossing cell.
        let cx = nx - 1, cy = ny - 1, cz = nz - 1
        var cellIndex = [Int32](repeating: -1, count: cx * cy * cz)
        var positions: [V3] = []
        positions.reserveCapacity(200_000)
        let cornerOff: [(Int, Int, Int)] = [(0,0,0),(1,0,0),(0,1,0),(1,1,0),(0,0,1),(1,0,1),(0,1,1),(1,1,1)]
        let edgePairs: [(Int, Int)] = [(0,1),(2,3),(4,5),(6,7),(0,2),(1,3),(4,6),(5,7),(0,4),(1,5),(2,6),(3,7)]
        vals.withUnsafeBufferPointer { v in
            var cv = [Float](repeating: 0, count: 8)
            for k in 0..<cz {
                for j in 0..<cy {
                    for i in 0..<cx {
                        var inside = 0
                        for c in 0..<8 {
                            let o = cornerOff[c]
                            let val = v[((k + o.2) * ny + (j + o.1)) * nx + (i + o.0)]
                            cv[c] = val
                            if val < 0 { inside += 1 }
                        }
                        if inside == 0 || inside == 8 { continue }
                        var acc = V3(0, 0, 0)
                        var n: Float = 0
                        for e in edgePairs {
                            let a = cv[e.0], b = cv[e.1]
                            if (a < 0) != (b < 0) {
                                let t = a / (a - b)
                                let oa = cornerOff[e.0], ob = cornerOff[e.1]
                                let pa = V3(Float(oa.0), Float(oa.1), Float(oa.2))
                                let pb = V3(Float(ob.0), Float(ob.1), Float(ob.2))
                                acc += pa + (pb - pa) * t
                                n += 1
                            }
                        }
                        let local = acc / n
                        let p = lo + (V3(Float(i), Float(j), Float(k)) + local) * h
                        cellIndex[(k * cy + j) * cx + i] = Int32(positions.count)
                        positions.append(p)
                    }
                }
            }
        }

        // 3. Quads around every sign-changing grid edge.
        var quads: [(Int32, Int32, Int32, Int32)] = []
        quads.reserveCapacity(positions.count)
        @inline(__always) func cell(_ i: Int, _ j: Int, _ k: Int) -> Int32 { cellIndex[(k * cy + j) * cx + i] }
        vals.withUnsafeBufferPointer { v in
            for k in 0..<nz {
                for j in 0..<ny {
                    for i in 0..<nx {
                        let a = v[(k * ny + j) * nx + i] < 0
                        if i < cx && j > 0 && k > 0 && j < cy && k < cz {
                            let b = v[(k * ny + j) * nx + i + 1] < 0
                            if a != b {
                                quads.append((cell(i, j - 1, k - 1), cell(i, j, k - 1), cell(i, j, k), cell(i, j - 1, k)))
                            }
                        }
                        if j < cy && i > 0 && k > 0 && i < cx && k < cz {
                            let b = v[(k * ny + j + 1) * nx + i] < 0
                            if a != b {
                                quads.append((cell(i - 1, j, k - 1), cell(i, j, k - 1), cell(i, j, k), cell(i - 1, j, k)))
                            }
                        }
                        if k < cz && i > 0 && j > 0 && i < cx && j < cy {
                            let b = v[((k + 1) * ny + j) * nx + i] < 0
                            if a != b {
                                quads.append((cell(i - 1, j - 1, k), cell(i, j - 1, k), cell(i, j, k), cell(i - 1, j, k)))
                            }
                        }
                    }
                }
            }
        }

        // 4. Project vertices onto the true surface, compute normals from the field gradient.
        var normals = [V3](repeating: V3(0, 1, 0), count: positions.count)
        positions.withUnsafeMutableBufferPointer { pbuf in
            normals.withUnsafeMutableBufferPointer { nbuf in
                let pb = pbuf.baseAddress!, nb = nbuf.baseAddress!
                let n = pbuf.count
                let chunk = 2048
                DispatchQueue.concurrentPerform(iterations: (n + chunk - 1) / chunk) { c in
                    for idx in (c * chunk)..<min(n, (c + 1) * chunk) {
                        var p = pb[idx]
                        let start = p
                        for _ in 0..<4 {
                            let d = f(p)
                            if abs(d) < h * 1e-3 { break }
                            let g = gradient(f, p, h * 0.25)
                            let gg = dot3(g, g)
                            if gg < 1e-10 { break }
                            var step = g * (d / gg)
                            let sl = len(step)
                            if sl > h * 0.5 { step *= (h * 0.5) / sl }
                            p -= step
                        }
                        if len(p - start) > h * 1.2 { p = start }
                        pb[idx] = p
                        var g = gradient(f, p, h * 0.5)
                        if dot3(g, g) < 1e-12 { g = V3(0, 1, 0) }
                        nb[idx] = norm(g)
                    }
                }
            }
        }

        // 5. Triangulate with consistent outward winding.
        var indices: [UInt32] = []
        indices.reserveCapacity(quads.count * 6)
        for q in quads {
            if q.0 < 0 || q.1 < 0 || q.2 < 0 || q.3 < 0 { continue }
            var ids = [Int(q.0), Int(q.1), Int(q.2), Int(q.3)]
            let P = ids.map { positions[$0] }
            let navg = normals[ids[0]] + normals[ids[1]] + normals[ids[2]] + normals[ids[3]]
            let tn = cross3(P[1] - P[0], P[2] - P[0]) + cross3(P[2] - P[0], P[3] - P[0])
            if dot3(tn, navg) < 0 { ids.reverse() }
            let Q = ids.map { positions[$0] }
            let tris: [(Int, Int, Int)]
            if len(Q[0] - Q[2]) < len(Q[1] - Q[3]) { tris = [(0, 1, 2), (0, 2, 3)] } else { tris = [(0, 1, 3), (1, 2, 3)] }
            for t in tris {
                let a = Q[t.0], b = Q[t.1], c = Q[t.2]
                if len(cross3(b - a, c - a)) < 1e-12 { continue }
                indices.append(UInt32(ids[t.0])); indices.append(UInt32(ids[t.1])); indices.append(UInt32(ids[t.2]))
            }
        }
        let dt = Date().timeIntervalSince(t0)
        if !label.isEmpty {
            print(String(format: "  mesh %-22@ grid %4dx%4dx%4d  verts %7d  tris %7d  %.2fs", label as NSString, nx, ny, nz, positions.count, indices.count / 3, dt))
        }
        return Mesh(positions: positions, normals: normals, uvs: [], indices: indices)
    }

    /// Convert to SceneKit geometry using compact Float buffers.
    static func geometry(_ m: Mesh) -> SCNGeometry {
        var pos = [Float](); pos.reserveCapacity(m.positions.count * 3)
        for p in m.positions { pos.append(p.x); pos.append(p.y); pos.append(p.z) }
        var nor = [Float](); nor.reserveCapacity(m.normals.count * 3)
        for n in m.normals { nor.append(n.x); nor.append(n.y); nor.append(n.z) }
        let pData = pos.withUnsafeBufferPointer { Data(buffer: $0) }
        let nData = nor.withUnsafeBufferPointer { Data(buffer: $0) }
        let vsrc = SCNGeometrySource(data: pData, semantic: .vertex, vectorCount: m.positions.count,
                                     usesFloatComponents: true, componentsPerVector: 3, bytesPerComponent: 4,
                                     dataOffset: 0, dataStride: 12)
        let nsrc = SCNGeometrySource(data: nData, semantic: .normal, vectorCount: m.normals.count,
                                     usesFloatComponents: true, componentsPerVector: 3, bytesPerComponent: 4,
                                     dataOffset: 0, dataStride: 12)
        var sources = [vsrc, nsrc]
        if m.uvs.count == m.positions.count {
            var uv = [Float](); uv.reserveCapacity(m.uvs.count * 2)
            for t in m.uvs { uv.append(t.x); uv.append(t.y) }
            let uData = uv.withUnsafeBufferPointer { Data(buffer: $0) }
            sources.append(SCNGeometrySource(data: uData, semantic: .texcoord, vectorCount: m.uvs.count,
                                             usesFloatComponents: true, componentsPerVector: 2, bytesPerComponent: 4,
                                             dataOffset: 0, dataStride: 8))
        }
        let iData = m.indices.withUnsafeBufferPointer { Data(buffer: $0) }
        let el = SCNGeometryElement(data: iData, primitiveType: .triangles, primitiveCount: m.indices.count / 3, bytesPerIndex: 4)
        return SCNGeometry(sources: sources, elements: [el])
    }

    /// Parametric surface helper: grid (nu x nv) with a mapping returning position, normal and uv.
    static func grid(nu: Int, nv: Int, closedU: Bool = false, _ map: (Float, Float) -> (V3, V3, V2)) -> Mesh {
        var m = Mesh()
        let cols = closedU ? nu : nu + 1
        for j in 0...nv {
            for i in 0..<cols {
                let u = Float(i) / Float(nu), v = Float(j) / Float(nv)
                let (p, n, t) = map(u, v)
                m.positions.append(p); m.normals.append(n); m.uvs.append(t)
            }
        }
        for j in 0..<nv {
            for i in 0..<nu {
                let i1 = closedU ? (i + 1) % nu : i + 1
                let a = UInt32(j * cols + i), b = UInt32(j * cols + i1)
                let c = UInt32((j + 1) * cols + i1), d = UInt32((j + 1) * cols + i)
                m.indices += [a, b, c, a, c, d]
            }
        }
        return m
    }

    /// Flip triangle winding where it disagrees with vertex normals (for parametric meshes).
    static func orientToNormals(_ m: inout Mesh) {
        var i = 0
        while i + 2 < m.indices.count {
            let a = Int(m.indices[i]), b = Int(m.indices[i + 1]), c = Int(m.indices[i + 2])
            let tn = cross3(m.positions[b] - m.positions[a], m.positions[c] - m.positions[a])
            let vn = m.normals[a] + m.normals[b] + m.normals[c]
            if dot3(tn, vn) < 0 { m.indices.swapAt(i + 1, i + 2) }
            i += 3
        }
    }
}
