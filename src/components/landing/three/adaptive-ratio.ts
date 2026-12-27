const SLOW_FRAME = 0.0205
const FRAMES_PER_SAMPLE = 30

/**
 * Lowers resolution when frames run slow, but only keeps a step that helped.
 * Browsers cap some devices at 30fps to save power; there, fewer pixels would
 * blur the scene and gain nothing, so the last step is undone.
 */
export function createAdaptiveRatio(max: number, apply: (ratio: number) => void, min = 0.6) {
    let ratio = max, total = 0, frames = 0, settled = false
    let before: { ratio: number; average: number } | null = null

    const change = (next: number) => {
        ratio = next
        apply(next)
    }

    return {
        get ratio() { return ratio },
        sample(delta: number) {
            if (settled || delta <= 0) return
            total += delta
            if (++frames < FRAMES_PER_SAMPLE) return
            const average = total / frames
            total = frames = 0

            if (before && average > before.average * 0.92) {
                settled = true
                change(before.ratio)
                return
            }
            before = null
            if (average > SLOW_FRAME && ratio > min) {
                before = { ratio, average }
                change(Math.max(min, ratio * 0.75))
            }
        },
    }
}
