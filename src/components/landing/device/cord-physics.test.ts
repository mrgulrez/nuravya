import { describe, expect, it } from "vitest"
import { createCordPhysics, type Vec } from "./cord-physics"

const gap = (a: Vec, b: Vec) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
const run = (cord: ReturnType<typeof createCordPhysics>, seconds: number, turn: number, pull?: Vec) => {
    for (let i = 0; i < seconds * 60; i++) cord.advance(1 / 60, turn, 0, pull)
}

describe("the pendant's cord", () => {
    it("stays attached to the loop and never stretches, however the pendant moves", () => {
        const cord = createCordPhysics()
        for (const [turn, pull] of [[0, undefined], [Math.PI, undefined], [-2, [14, 0, 0]], [3, [-14, 0, 6]]] as [number, Vec | undefined][]) {
            for (let i = 0; i < 40; i++) {
                cord.advance(1 / 60, turn, 0.1, pull)
                cord.paths().forEach((path, side) => {
                    expect(gap(path[path.length - 1], cord.pose().loop as Vec)).toBeLessThan(1e-6)
                    for (let n = 0; n < path.length - 3; n++) expect(gap(path[n], path[n + 1])).toBeLessThan(cord.spacing[side] * 1.12)
                })
            }
        }
    })

    it("crosses the strands when the pendant is turned to show its back", () => {
        const cord = createCordPhysics()
        cord.settle(0, 0)
        const near = () => cord.paths().map((path) => path[path.length - 4][0])
        expect(near()[0]).toBeLessThan(near()[1])
        cord.settle(Math.PI, 0)
        expect(near()[0]).toBeGreaterThan(near()[1])
    })

    it("swings when pulled, then comes back to rest", () => {
        const cord = createCordPhysics()
        run(cord, 0.6, 0, [0, 0, 14])
        expect(cord.pose().loop[2]).toBeGreaterThan(0.3)
        run(cord, 12, 0)
        expect(Math.abs(cord.pose().loop[2])).toBeLessThan(0.02)
        expect(Math.abs(cord.pose().lean)).toBeLessThan(0.02)
    })
})
