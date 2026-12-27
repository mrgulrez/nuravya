import {
    BackSide, CanvasTexture, CapsuleGeometry, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh,
    MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, RingGeometry, Scene, Shape, SphereGeometry,
    SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3, type BufferGeometry, type Material,
} from "three"

/**
 * Real proportions: one unit is 18 mm, so the pendant is 36 mm across and 10 mm
 * thick, about the size of a large coin. The USB-C plug is to the same scale.
 */
export const HALF_THICKNESS = 0.27

/** The two halves of the Nuravya mark, in the coordinates of NuravyaLogo.svg. */
const MARK = [
    [[130, 0], [130, 1328], [349, 1328], [349, 413], [957, 764], [957, 477]],
    [[1151, 1086], [543, 735], [543, 1023], [1370, 1500], [1370, 172], [1151, 172]],
] as const

const solid = (geometry: BufferGeometry, material: Material, shadow = true) => {
    const mesh = new Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = shadow
    return mesh
}

/** Turns a side profile into a round part facing the viewer. Smooth at any size. */
const turned = (profile: [number, number][]) => new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), 160).rotateX(Math.PI / 2)

/** A shallow lens, the way cover glass is ground. */
function lens(radius: number, rise: number) {
    const profile: [number, number][] = [[radius, -0.03]]
    for (let i = 0; i <= 24; i++) {
        const r = radius * (1 - i / 24)
        profile.push([r, rise * (1 - (r / radius) ** 2)])
    }
    return turned(profile)
}

function canvasTexture(size: number, draw: (context: CanvasRenderingContext2D) => void) {
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = size
    const context = canvas.getContext("2d")
    if (context) draw(context)
    const texture = new CanvasTexture(canvas)
    texture.anisotropy = 8
    return texture
}

/** Fine grain, as left by bead blasting. Breaks up reflections that would look computed. */
const grain = () => {
    const texture = canvasTexture(256, (context) => {
        const image = context.createImageData(256, 256)
        for (let i = 0; i < image.data.length; i += 4) {
            const value = 150 + Math.random() * 90
            image.data.set([value, value, value, 255], i)
        }
        context.putImageData(image, 0, 0)
    })
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.repeat.set(8, 2)
    return texture
}

/** The strands of a woven cord. */
const weave = () => {
    const texture = canvasTexture(64, (context) => {
        context.fillStyle = "#777"
        context.fillRect(0, 0, 64, 64)
        context.lineWidth = 9
        for (const [color, direction] of [["#fff", 1], ["#222", -1]] as const) {
            context.strokeStyle = color
            for (let x = -64; x < 128; x += 32) {
                context.beginPath()
                context.moveTo(x, direction > 0 ? 0 : 64)
                context.lineTo(x + 64, direction > 0 ? 64 : 0)
                context.stroke()
            }
        }
    })
    texture.wrapS = texture.wrapT = RepeatWrapping
    return texture
}

/** What would be laser-marked on the back: the charging coil's outline and plain words. */
const backPrint = () => {
    const texture = canvasTexture(1024, (context) => {
        context.fillStyle = "#E9ECF1"
        context.fillRect(0, 0, 1024, 1024)
        context.strokeStyle = "#A9B1C2"
        context.lineWidth = 3
        for (const radius of [196, 216, 236, 256]) {
            context.beginPath()
            context.arc(512, 512, radius, 0, Math.PI * 2)
            context.stroke()
        }
        context.fillStyle = "#4A5470"
        context.font = "500 40px system-ui, sans-serif"
        context.textAlign = "center"
        const curve = (text: string, middle: number, flip: boolean) => {
            const step = 0.067, start = middle - ((text.length - 1) * step * (flip ? -1 : 1)) / 2
            Array.from(text).forEach((letter, index) => {
                const angle = start + index * step * (flip ? -1 : 1)
                context.save()
                context.translate(512 + Math.cos(angle) * (flip ? 404 : 376), 512 + Math.sin(angle) * (flip ? 404 : 376))
                context.rotate(angle + (flip ? -Math.PI / 2 : Math.PI / 2))
                context.fillText(letter, 0, 0)
                context.restore()
            })
        }
        curve("Nuravya", -Math.PI / 2, false)
        curve("Wireless charging", Math.PI / 2, true)
        // A small lightning bolt at the centre of the coil.
        context.fillStyle = "#6B7690"
        context.beginPath()
        for (const [x, y] of [[526, 440], [468, 526], [508, 526], [498, 584], [556, 498], [516, 498]]) context.lineTo(x, y)
        context.fill()
    })
    texture.colorSpace = SRGBColorSpace
    return texture
}

export function createMaterials() {
    const roughness = grain()
    const cordBump = weave()
    return {
        aluminium: new MeshPhysicalMaterial({ color: "#D3D6DC", metalness: 1, roughness: 0.4, roughnessMap: roughness }),
        polished: new MeshStandardMaterial({ color: "#DDE1E8", metalness: 1, roughness: 0.14 }),
        glass: new MeshPhysicalMaterial({ color: "#0C1636", metalness: 0, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }),
        gasket: new MeshStandardMaterial({ color: "#07090F", roughness: 0.9 }),
        back: new MeshPhysicalMaterial({ map: backPrint(), roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
        etched: new MeshStandardMaterial({ color: "#C9CEDA", metalness: 0.9, roughness: 0.36 }),
        light: new MeshStandardMaterial({ color: "#FFB347", emissive: new Color("#FF9A2E"), emissiveIntensity: 2 }),
        cord: new MeshStandardMaterial({ color: "#26345F", roughness: 0.95, bumpMap: cordBump, bumpScale: 2.5 }),
        silicone: new MeshStandardMaterial({ color: "#F4F5F7", roughness: 0.75 }),
        cable: new MeshStandardMaterial({ color: "#F1F2F5", roughness: 0.6 }),
    }
}
export type DeviceMaterials = ReturnType<typeof createMaterials>

/** The pendant itself, facing +z. */
export function createPendant(materials: DeviceMaterials) {
    const pendant = new Group()

    // Body: one turned aluminium shell with a rounded edge.
    const side: [number, number][] = [[0.9, -HALF_THICKNESS]]
    for (let i = 0; i <= 40; i++) {
        const angle = -Math.PI / 2 + (i / 40) * Math.PI
        side.push([0.9 + 0.1 * Math.abs(Math.cos(angle)) ** 0.75, Math.sign(Math.sin(angle)) * Math.abs(Math.sin(angle)) ** 0.75 * HALF_THICKNESS])
    }
    side.push([0.9, HALF_THICKNESS])
    pendant.add(solid(turned(side), materials.aluminium))

    // Front: cover glass sitting in a dark gasket, so there is a visible seam.
    const gasket = solid(new CircleGeometry(0.905, 128), materials.gasket, false)
    gasket.position.z = HALF_THICKNESS - 0.004
    const glass = solid(lens(0.882, 0.045), materials.glass)
    glass.position.z = HALF_THICKNESS
    pendant.add(gasket, glass)
    const surface = (x: number, y: number) => HALF_THICKNESS + 0.045 * (1 - (x * x + y * y) / 0.882 ** 2)

    // The mark, small and etched, as a maker would do it.
    const scale = 0.00021
    for (const points of MARK) {
        const shape = new Shape(points.map(([x, y]) => new Vector2((x - 750) * scale, (750 - y) * scale)))
        const mark = solid(new ExtrudeGeometry(shape, { depth: 0.002, bevelEnabled: false }), materials.etched, false)
        mark.position.z = surface(0, 0) - 0.0005
        pendant.add(mark)
    }

    // Two microphones, and the light that shows it is listening.
    for (const x of [-0.075, 0.075]) {
        const rim = solid(new RingGeometry(0.017, 0.025, 32), materials.etched, false)
        const hole = solid(new CircleGeometry(0.018, 32), materials.gasket, false)
        rim.position.set(x, -0.66, surface(x, -0.66) + 0.004)
        hole.position.set(x, -0.66, surface(x, -0.66) + 0.003)
        pendant.add(rim, hole)
    }
    const led = solid(new CapsuleGeometry(0.014, 0.075, 6, 16).rotateZ(Math.PI / 2), materials.light, false)
    led.position.set(0, 0.66, surface(0, 0.66))
    led.scale.z = 0.4
    pendant.add(led)

    // Mute switch in a recess on the right edge, shown in the on position to match the light.
    const recess = solid(new CapsuleGeometry(0.085, 0.3, 8, 24), materials.gasket, false)
    recess.scale.x = 0.22
    recess.position.x = 0.992
    const slider = solid(new CapsuleGeometry(0.066, 0.08, 8, 24), materials.polished)
    slider.scale.x = 0.42
    slider.position.set(1.0, 0.08, 0)
    pendant.add(recess, slider)

    // Back: a steel ring holding the cover that the charging coil sits under.
    const steel = solid(new TorusGeometry(0.855, 0.03, 24, 160), materials.polished)
    steel.scale.z = 0.6
    steel.position.z = -HALF_THICKNESS
    const cover = solid(new CircleGeometry(0.84, 128), materials.back)
    cover.rotation.y = Math.PI
    cover.position.z = -HALF_THICKNESS - 0.008
    pendant.add(steel, cover)

    // Loop for the cord, set into the top edge.
    const loop = solid(new TorusGeometry(0.105, 0.034, 24, 64), materials.polished)
    loop.rotation.y = Math.PI / 2
    loop.position.y = 1.075
    pendant.add(loop)
    return pendant
}

export function createCord(points: [number, number, number][], materials: DeviceMaterials, closed = false) {
    const curve = new CatmullRomCurve3(points.map((point) => new Vector3(...point)), closed, "centripetal")
    const geometry = new TubeGeometry(curve, 320, 0.046, 16, closed)
    // Wrap the weave evenly along the length.
    const uv = geometry.attributes.uv, repeats = curve.getLength() / 0.16
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * repeats)
    return solid(geometry, materials.cord)
}

/** Charging puck, lying in the xz plane with its top at y = 0, and its USB-C cable. */
export function createCharger(materials: DeviceMaterials) {
    const charger = new Group()
    const height = 0.36
    const base = new LatheGeometry([[0, -height], [1.08, -height], [1.14, -height + 0.02], [1.16, -height + 0.07], [1.16, -0.05], [1.14, -0.015], [1.1, 0]].map(([x, y]) => new Vector2(x, y)), 160)
    const pad = new LatheGeometry([[1.1, 0], [1.02, -0.012], [0, -0.012]].map(([x, y]) => new Vector2(x, y)), 160)
    charger.add(solid(base, materials.aluminium), solid(pad, materials.silicone))

    const floor = -height
    const relief = solid(new CylinderGeometry(0.1, 0.13, 0.3, 32).rotateZ(-Math.PI / 2), materials.cable)
    relief.position.set(1.28, floor + 0.15, 0)
    const path = new CatmullRomCurve3([[1.3, 0.15, 0], [1.7, 0.1, 0.04], [2.3, 0.09, 0.4], [2.5, 0.09, 1.1], [2.05, 0.09, 1.65], [1.5, 0.1, 1.75]].map(([x, y, z]) => new Vector3(x, floor + y, z)))
    charger.add(relief, solid(new TubeGeometry(path, 160, 0.085, 20), materials.cable))

    // USB-C plug: a 12 mm grip and an 8.3 mm shell.
    const plug = new Group()
    const pill = new Shape()
    const w = 0.23, h = 0.072
    pill.moveTo(-w + h, -h).lineTo(w - h, -h).absarc(w - h, 0, h, -Math.PI / 2, Math.PI / 2).lineTo(-w + h, h).absarc(-w + h, 0, h, Math.PI / 2, Math.PI * 1.5)
    const inner = new Shape()
    const a = 0.205, c = 0.05
    inner.moveTo(-a + c, -c).lineTo(a - c, -c).absarc(a - c, 0, c, -Math.PI / 2, Math.PI / 2).lineTo(-a + c, c).absarc(-a + c, 0, c, Math.PI / 2, Math.PI * 1.5)
    const bodyShape = new Shape()
    const bw = 0.33, bh = 0.17
    bodyShape.moveTo(-bw + bh, -bh).lineTo(bw - bh, -bh).absarc(bw - bh, 0, bh, -Math.PI / 2, Math.PI / 2).lineTo(-bw + bh, bh).absarc(-bw + bh, 0, bh, Math.PI / 2, Math.PI * 1.5)
    const body = solid(new ExtrudeGeometry(bodyShape, { depth: 0.8, bevelSize: 0.02, bevelThickness: 0.03, bevelSegments: 6, curveSegments: 32 }), materials.cable)
    pill.holes.push(inner)
    const shell = solid(new ExtrudeGeometry(pill, { depth: 0.37, bevelEnabled: false, curveSegments: 32 }), materials.polished)
    shell.position.z = 0.82
    const tongue = solid(new PlaneGeometry(0.3, 0.3).rotateX(-Math.PI / 2), materials.gasket, false)
    tongue.position.z = 0.98
    plug.add(body, shell, tongue)
    plug.rotation.y = -Math.PI / 2 + 0.12
    plug.position.set(1.5, floor + 0.19, 1.75)
    charger.add(plug)
    return charger
}

/** A photo studio to reflect: grey walls and soft boxes. */
export function createStudio() {
    const studio = new Scene()
    studio.add(new Mesh(new SphereGeometry(20, 32, 16), new MeshBasicMaterial({ color: "#AEB4BF", side: BackSide })))
    const box = (width: number, height: number, position: [number, number, number], power: number) => {
        const panel = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ color: new Color(power, power, power), side: 2 }))
        panel.position.set(...position)
        panel.lookAt(0, 0, 0)
        studio.add(panel)
    }
    box(9, 9, [-9, 9, 7], 7)
    box(3, 14, [12, 2, 3], 6)
    box(14, 5, [0, 13, -3], 5)
    box(5, 10, [-12, 0, -6], 3)
    box(12, 3, [0, -11, 6], 0.7)
    // A window behind the camera, for a soft diagonal on the glass.
    box(7, 9, [-7.5, 5.5, 15], 2.6)
    return studio
}
