import {
    CanvasTexture, DirectionalLight, Group, Mesh, NeutralToneMapping, VSMShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene,
    ShadowMaterial, Texture, Vector3, WebGLRenderer, type Material,
} from "three"
import { createCordMesh } from "./cord-mesh"
import type { CordPhysics } from "./cord-physics"
import { createCharger, createCord, createMaterials, createPendant, createStudio, HALF_THICKNESS } from "./device-parts"

/** Height of the loop above the pendant's centre. */
const LOOP = 1.115

export type DeviceView = "front" | "back" | "charging"
export type DeviceFrame = { cord: CordPhysics; tableTurn: number; pulse: number; view: DeviceView }

/** Drawn like a product photo: neutral light, soft shadows, real proportions. */
export function createDeviceRenderer(canvas: HTMLCanvasElement) {
    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" })
    renderer.toneMapping = NeutralToneMapping
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = VSMShadowMap
    const scene = new Scene()
    const camera = new PerspectiveCamera(26, 1, 0.1, 60)

    const pmrem = new PMREMGenerator(renderer)
    const studio = createStudio()
    const environment = pmrem.fromScene(studio, 0.02)
    scene.environment = environment.texture
    scene.environmentIntensity = 0.75
    pmrem.dispose()

    const key = new DirectionalLight("#FFFFFF", 1.5)
    key.position.set(-3.5, 7, 4)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.radius = 7
    key.shadow.blurSamples = 20
    key.shadow.bias = -0.0004
    key.shadow.normalBias = 0.02
    Object.assign(key.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 18 })
    scene.add(key)

    const materials = createMaterials()
    const pendant = createPendant(materials)

    // Hanging from the neck.
    const hanging = new Group()
    hanging.position.y = -0.55
    const strands = [createCordMesh(materials.cord), createCordMesh(materials.cord)]
    for (const { mesh } of strands) hanging.add(mesh)

    // Lying on its charger, the cord loose on the table.
    const table = new Group()
    const top = -0.36
    const charger = createCharger(materials)
    const loose = createCord([
        [0, HALF_THICKNESS, -1.115], [0.25, 0.12, -1.32], [0.85, top + 0.06, -1.7], [1.75, top + 0.05, -2.05], [2.1, top + 0.05, -2.9], [1.2, top + 0.05, -3.5],
        [-0.1, top + 0.05, -3.2], [-1.2, top + 0.05, -3.1], [-1.65, top + 0.05, -2.4], [-1.1, top + 0.06, -1.75], [-0.25, 0.12, -1.32],
    ], materials, true)
    const ground = new Mesh(new PlaneGeometry(30, 30).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.22 }))
    ground.position.y = top
    ground.receiveShadow = true
    table.add(charger, loose, ground)
    scene.add(hanging, table)

    const target = new Vector3(), offset = new Vector3()
    let shown: DeviceView | null = null
    let aspect = 1

    /** Moves the one pendant between its two settings, and the camera with it. */
    const setView = (view: DeviceView) => {
        const flat = view === "charging"
        hanging.visible = !flat
        table.visible = flat
        ;(flat ? table : hanging).add(pendant)
        pendant.position.set(0, HALF_THICKNESS + 0.006, 0)
        pendant.rotation.set(-Math.PI / 2, 0, 0)
        const narrow = aspect < 0.95 ? 0.95 / aspect : 1
        if (flat) {
            camera.position.set(-1.1, 5.2, 7.2).multiplyScalar(1.2 * narrow)
            target.set(0.32, -0.1, 0)
        } else {
            camera.position.set(0, 0, 7.4 * Math.min(narrow, 1.25))
            target.set(0, 0, 0)
        }
        camera.lookAt(target)
        shown = view
    }

    return {
        resize(width: number, height: number) {
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
            renderer.setSize(width, height, false)
            aspect = width / height
            camera.aspect = aspect
            camera.updateProjectionMatrix()
            shown = null
        },
        render({ cord, tableTurn, pulse, view }: DeviceFrame) {
            if (shown !== view) setView(view)
            if (view === "charging") {
                table.rotation.y = tableTurn
            } else {
                // The pendant hangs from its loop, so it pivots there and not at its centre.
                const { loop, turn, tip, lean } = cord.pose()
                pendant.rotation.set(tip, turn, lean, "ZXY")
                pendant.position.set(0, -LOOP, 0).applyEuler(pendant.rotation).add(offset.set(loop[0], loop[1], loop[2]))
                cord.paths().forEach((path, side) => strands[side].update(path))
            }
            materials.light.emissiveIntensity = 0.7 + pulse * 1.6
            renderer.render(scene, camera)
        },
        dispose() {
            const release = (root: Scene) => root.traverse((object) => {
                if (!(object instanceof Mesh)) return
                object.geometry.dispose()
                const material = object.material as Material
                for (const value of Object.values(material)) if (value instanceof Texture || value instanceof CanvasTexture) value.dispose()
                material.dispose()
            })
            release(scene)
            release(studio)
            environment.dispose()
            renderer.dispose()
        },
    }
}
