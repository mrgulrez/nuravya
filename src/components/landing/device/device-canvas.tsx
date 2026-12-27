"use client"

import { useEffect, useRef } from "react"
import { ease, mountScene } from "../three/mount-scene"
import { createCordPhysics } from "./cord-physics"
import type { DeviceView } from "./device-renderer"

const loadDevice = async (canvas: HTMLCanvasElement) => (await import("./device-renderer")).createDeviceRenderer(canvas)

/** Resting angle for each view. The back is half a turn from the front, so it swings round. */
const REST: Record<DeviceView, number> = { front: -0.42, back: Math.PI - 0.34, charging: 0 }

const TIP = 0.08
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

/** The pendant in 3D. It turns as the page scrolls, and it can be pulled and spun on its cord. */
export function DeviceCanvas({ label, view }: { label: string; view: DeviceView }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const viewRef = useRef(view)
    useEffect(() => { viewRef.current = view }, [view])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const cord = createCordPhysics()
        let seconds = 0, tableTurn = 0, drawn: DeviceView | null = null
        const drag = { active: false, x: 0, y: 0, turn: 0, tip: 0, pullX: 0, pullZ: 0 }

        const unmount = mountScene(canvas, {
            load: loadDevice,
            onFrame(device, { delta, reduced, stale }) {
                const box = canvas.getBoundingClientRect()
                const progress = (window.innerHeight / 2 - (box.top + box.height / 2)) / window.innerHeight
                const view = viewRef.current, onTable = view === "charging"
                const turn = REST[view] + (reduced ? 0 : progress * (onTable ? 0.3 : 0.5)) + drag.turn
                const tip = TIP + drag.tip
                const changed = drawn !== view
                if (reduced && !stale && !changed && !drag.active) return

                if (onTable) {
                    tableTurn = changed || reduced ? turn : tableTurn + (turn - tableTurn) * ease(7, delta)
                } else if (reduced || drawn === null || drawn === "charging") {
                    // Arriving from the table is a cut, so it should already be hanging still.
                    cord.settle(turn, tip)
                } else {
                    cord.advance(delta, turn, tip, [drag.pullX, 0, drag.pullZ])
                }
                drawn = view

                if (!reduced) {
                    seconds += delta
                    // The hand's pull lasts only while it moves; letting go lets the cord unwind.
                    drag.pullX *= 1 - ease(6, delta)
                    drag.pullZ *= 1 - ease(6, delta)
                    if (!drag.active) {
                        drag.turn *= 1 - ease(1.1, delta)
                        drag.tip *= 1 - ease(1.4, delta)
                    }
                }
                device.render({ cord, tableTurn, pulse: reduced ? 0.5 : Math.sin(seconds * 1.6) * 0.5 + 0.5, view })
            },
        })

        const onDown = (event: PointerEvent) => {
            Object.assign(drag, { active: true, x: event.clientX, y: event.clientY })
            canvas.setPointerCapture(event.pointerId)
        }
        const onMove = (event: PointerEvent) => {
            if (!drag.active) return
            const x = event.clientX - drag.x, y = event.clientY - drag.y
            // Two full turns is as far as the cord winds.
            drag.turn = clamp(drag.turn + x * 0.011, Math.PI * 4)
            drag.tip = clamp(drag.tip + y * 0.006, 0.6)
            drag.pullX = clamp(drag.pullX + x * 0.6, 22)
            drag.pullZ = clamp(drag.pullZ - y * 0.4, 14)
            Object.assign(drag, { x: event.clientX, y: event.clientY })
        }
        const onUp = () => { drag.active = false }
        canvas.addEventListener("pointerdown", onDown)
        canvas.addEventListener("pointermove", onMove)
        canvas.addEventListener("pointerup", onUp)
        canvas.addEventListener("pointercancel", onUp)
        return () => {
            canvas.removeEventListener("pointerdown", onDown)
            canvas.removeEventListener("pointermove", onMove)
            canvas.removeEventListener("pointerup", onUp)
            canvas.removeEventListener("pointercancel", onUp)
            unmount()
        }
    }, [])

    return <canvas ref={canvasRef} role="img" aria-label={label} className="scene-canvas h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />
}
