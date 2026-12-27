/**
 * The pendant hanging on its cord, simulated.
 *
 * Two strands run from the neck to the pendant's loop. Each is a chain of
 * points moved by Verlet integration and held at a fixed spacing, so the cord
 * hangs, swings and never stretches. The pendant is a heavy body at the bottom:
 * it swings with the cord, and turning it twists the strands around each other,
 * which pushes back like a real cord does.
 */
export type Vec = [number, number, number]

const NODES = 26
const STEP = 1 / 240
/** Gentler than real gravity at this scale, which would swing too fast to watch. */
const GRAVITY = 46
/** How close the two strands can get: the thickness of the cord. */
const THICKNESS = 0.1
const NECK: readonly [Vec, Vec] = [[-1.5, 4.6, 0], [1.5, 4.6, 0]]
/** Where the cord grips the loop, in the pendant's own space, measured from the loop. */
const GRIP: readonly [Vec[], Vec[]] = [
    [[0, 0, 0], [-0.05, 0.085, 0], [-0.075, 0.2, 0]],
    [[0, 0, 0], [0.05, 0.085, 0], [0.075, 0.2, 0]],
]
const HANG = 1.115

type Strand = { now: Vec[]; before: Vec[]; spacing: number }

const lerp = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

export function createCordPhysics() {
    // The loop is the point where cord and pendant meet.
    const rest: Vec = [0, HANG, 0]
    const loop: Vec = [...rest], loopSpeed: Vec = [0, 0, 0]
    let turn = 0, turnSpeed = 0, tip = 0, tipSpeed = 0, lean = 0, leanSpeed = 0

    /** Turns a point fixed to the pendant into its place in the scene. */
    const grip = ([x, y, z]: Vec): Vec => {
        const cl = Math.cos(lean), sl = Math.sin(lean), ct = Math.cos(tip), st = Math.sin(tip), cy = Math.cos(turn), sy = Math.sin(turn)
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy
        const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct
        return [loop[0] + x1 * cl - y2 * sl, loop[1] + x1 * sl + y2 * cl, loop[2] + z2]
    }

    const strands = GRIP.map((points, side): Strand => {
        const end = grip(points[2]), start = NECK[side]
        const now = Array.from({ length: NODES }, (_, i) => lerp(start, end, i / (NODES - 1)))
        const length = Math.hypot(end[0] - start[0], end[1] - start[1], end[2] - start[2])
        // A touch longer than the gap, so the cord drapes instead of being drawn like wire.
        return { now, before: now.map((point) => [...point] as Vec), spacing: (length * 1.012) / (NODES - 1) }
    })

    const reaches = NECK.map((neck) => Math.hypot(...neck.map((value, axis) => value - rest[axis])))

    const step = (targetTurn: number, targetTip: number, pull: Vec) => {
        // The pendant falls, the hand pulls, and the two strands hold it: a true pendulum.
        const from: Vec = [...loop]
        for (const axis of [0, 1, 2] as const) {
            loopSpeed[axis] = (loopSpeed[axis] + (pull[axis] - (axis === 1 ? GRAVITY : 0)) * STEP) * (1 - 1.7 * STEP)
            loop[axis] += loopSpeed[axis] * STEP
        }
        // Winding the strands around each other uses up cord, so the pendant rises.
        const wound = 1 - 0.0004 * turn * turn
        for (let pass = 0; pass < 4; pass++) {
            NECK.forEach((neck, side) => {
                const dx = loop[0] - neck[0], dy = loop[1] - neck[1], dz = loop[2] - neck[2]
                const reach = Math.hypot(dx, dy, dz), limit = reaches[side] * wound
                if (reach <= limit) return
                const back = limit / reach
                loop[0] = neck[0] + dx * back; loop[1] = neck[1] + dy * back; loop[2] = neck[2] + dz * back
            })
        }
        for (const axis of [0, 1, 2] as const) loopSpeed[axis] = (loop[axis] - from[axis]) / STEP

        // Turning winds the cord, and a wound cord unwinds: a slightly springy turn.
        turnSpeed = (turnSpeed + (targetTurn - turn) * 34 * STEP) * (1 - 6.4 * STEP)
        turn += turnSpeed * STEP
        // The body lags behind the loop, as weight hanging below a pivot does.
        tipSpeed = (tipSpeed + ((targetTip - tip) * 60 + loopSpeed[2] * 5) * STEP) * (1 - 5 * STEP)
        tip += tipSpeed * STEP
        leanSpeed = (leanSpeed + ((loop[0] / 4 - lean) * 70 - loopSpeed[0] * 9) * STEP) * (1 - 4.5 * STEP)
        lean = clamp(lean + leanSpeed * STEP, 0.6)

        for (const { now, before } of strands) {
            for (let i = 1; i < NODES - 1; i++) {
                for (const axis of [0, 1, 2] as const) {
                    const moved = (now[i][axis] - before[i][axis]) * 0.985
                    before[i][axis] = now[i][axis]
                    now[i][axis] += moved
                }
                now[i][1] -= GRAVITY * STEP * STEP
            }
        }

        const ends = GRIP.map((points) => [grip(points[2]), grip([points[2][0] * 1.1, points[2][1] + 0.13, 0])])
        for (let pass = 0; pass < 22; pass++) {
            // The strands cannot pass through each other.
            const [left, right] = strands
            for (let i = 1; i < NODES - 1; i++) {
                for (let j = Math.max(1, i - 2); j <= Math.min(NODES - 2, i + 2); j++) {
                    const a = left.now[i], b = right.now[j]
                    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
                    const distance = Math.hypot(dx, dy, dz) || 1e-6
                    if (distance >= THICKNESS) continue
                    const push = (THICKNESS - distance) / distance / 2
                    a[0] -= dx * push; a[1] -= dy * push; a[2] -= dz * push
                    b[0] += dx * push; b[1] += dy * push; b[2] += dz * push
                }
            }
            strands.forEach(({ now, spacing }, side) => {
                now[0] = [...NECK[side]]
                now[NODES - 1] = [...ends[side][0]]
                // The last length leaves the loop in the direction the loop faces, which carries the twist up.
                now[NODES - 2] = lerp(now[NODES - 2], ends[side][1], 0.5)
                for (let i = 0; i < NODES - 1; i++) {
                    const a = now[i], b = now[i + 1]
                    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
                    const distance = Math.hypot(dx, dy, dz) || 1e-6
                    const fixedA = i === 0, fixedB = i === NODES - 2
                    const share = (distance - spacing) / distance / (fixedA || fixedB ? 1 : 2)
                    if (!fixedA) { a[0] += dx * share; a[1] += dy * share; a[2] += dz * share }
                    if (!fixedB) { b[0] -= dx * share; b[1] -= dy * share; b[2] -= dz * share }
                }
            })
        }
    }

    let left = 0
    return {
        /** Moves time forward. `pull` is the hand's sideways and forward force. */
        advance(delta: number, targetTurn: number, targetTip: number, pull: Vec = [0, 0, 0]) {
            left = Math.min(left + delta, 0.05)
            for (; left >= STEP; left -= STEP) step(targetTurn, targetTip, pull)
        },
        /** Goes straight to where everything would come to rest, for reduced motion and first paint. */
        settle(targetTurn: number, targetTip: number) {
            // Turn gradually, so the strands wind around each other instead of jumping through.
            const from = turn, steps = 480
            for (let i = 1; i <= steps; i++) {
                turnSpeed = tipSpeed = leanSpeed = 0
                loopSpeed.fill(0)
                loop.splice(0, 3, ...rest)
                lean = 0
                turn = from + (targetTurn - from) * Math.min(1, i / 240)
                tip = targetTip
                step(turn, tip, [0, 0, 0])
            }
        },
        /** The centre line of each strand, from the neck into the loop. */
        paths: () => strands.map(({ now }, side) => [...now, grip(GRIP[side][1]), grip(GRIP[side][0])]),
        pose: () => ({ loop, turn, tip, lean }),
        spacing: strands.map((strand) => strand.spacing),
    }
}
export type CordPhysics = ReturnType<typeof createCordPhysics>
