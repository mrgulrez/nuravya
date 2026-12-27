import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Mesh, Vector3, type Material } from "three"
import type { Vec } from "./cord-physics"

const ALONG = 120
const AROUND = 12
const RADIUS = 0.046

/** A round cord whose shape can change every frame without allocating a new geometry. */
export function createCordMesh(material: Material) {
    const count = (ALONG + 1) * (AROUND + 1)
    const position = new BufferAttribute(new Float32Array(count * 3), 3)
    const normal = new BufferAttribute(new Float32Array(count * 3), 3)
    const uv = new BufferAttribute(new Float32Array(count * 2), 2)
    const index: number[] = []
    for (let i = 0; i < ALONG; i++) {
        for (let j = 0; j < AROUND; j++) {
            const a = i * (AROUND + 1) + j, b = a + AROUND + 1
            index.push(a, a + 1, b, b, a + 1, b + 1)
        }
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute("position", position)
    geometry.setAttribute("normal", normal)
    geometry.setAttribute("uv", uv)
    geometry.setIndex(index)
    const mesh = new Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false

    const points: Vector3[] = []
    const curve = new CatmullRomCurve3(points, false, "centripetal")
    const centre = new Vector3(), ahead = new Vector3(), tangent = new Vector3(), side = new Vector3(), up = new Vector3()

    const update = (path: readonly Vec[]) => {
        path.forEach((point, i) => { (points[i] ??= new Vector3()).set(...point) })
        side.set(1, 0, 0)
        let travelled = 0
        for (let i = 0; i <= ALONG; i++) {
            // Look back at the very end, where there is nothing ahead.
            const t = i / ALONG, last = i === ALONG
            curve.getPoint(t, centre)
            curve.getPoint(last ? t - 0.002 : t + 0.002, ahead)
            tangent.subVectors(ahead, centre).multiplyScalar(last ? -1 : 1).normalize()
            // Carry the frame along the cord, so the weave never spins on its own.
            side.addScaledVector(tangent, -side.dot(tangent)).normalize()
            up.crossVectors(tangent, side)
            if (i > 0) travelled += Math.hypot(centre.x - previous.x, centre.y - previous.y, centre.z - previous.z)
            previous.copy(centre)
            for (let j = 0; j <= AROUND; j++) {
                const angle = (j / AROUND) * Math.PI * 2, c = Math.cos(angle), s = Math.sin(angle), n = i * (AROUND + 1) + j
                const nx = side.x * c + up.x * s, ny = side.y * c + up.y * s, nz = side.z * c + up.z * s
                normal.setXYZ(n, nx, ny, nz)
                position.setXYZ(n, centre.x + nx * RADIUS, centre.y + ny * RADIUS, centre.z + nz * RADIUS)
                uv.setXY(n, travelled / 0.16, j / AROUND)
            }
        }
        position.needsUpdate = normal.needsUpdate = uv.needsUpdate = true
    }
    const previous = new Vector3()
    return { mesh, update }
}
