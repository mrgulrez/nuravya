"use client"

import { useEffect, useRef } from "react"

/** How much each bar follows the voice. Uneven, as speech is. */
const SHAPE = [0.35, 0.6, 0.45, 0.85, 0.7, 1, 0.8, 0.95, 0.6, 0.75, 0.45, 0.3]

/** The call screen's sound bars, driven by the real loudness of the sample playing. */
export function VoiceBars({ getVoice }: { getVoice: () => number }) {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const root = ref.current
        if (!root) return
        const bars = Array.from(root.children) as HTMLElement[]
        let request = 0, level = 0
        const draw = (now: number) => {
            request = requestAnimationFrame(draw)
            const target = getVoice()
            if (target === 0 && level < 0.004) return
            level += (target - level) * (target > level ? 0.45 : 0.14)
            bars.forEach((bar, index) => {
                const flutter = 0.7 + 0.3 * Math.sin(now / 85 + index * 1.9)
                bar.style.height = `${Math.min(100, 10 + level * SHAPE[index] * flutter * 100)}%`
            })
        }
        const watch = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(request)
            if (entry.isIntersecting) request = requestAnimationFrame(draw)
        })
        watch.observe(root)
        return () => { cancelAnimationFrame(request); watch.disconnect() }
    }, [getVoice])

    return (
        <div ref={ref} aria-hidden="true" className="flex h-24 items-center justify-center gap-2">
            {SHAPE.map((_, index) => <span key={index} style={{ height: "10%" }} className="w-1.5 rounded-full bg-glow" />)}
        </div>
    )
}
