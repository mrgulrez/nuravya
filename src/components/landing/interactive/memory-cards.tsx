"use client"

import type { CSSProperties } from "react"
import { MEMORY_STORY, type Memory } from "../content"

type MemoryCardsProps = { memories: readonly (Memory & { step: number })[]; activeStep: number; recalledId?: string }

/** Memories as cards in space: new ones arrive from a distance, a recalled one steps forward. */
export function MemoryCards({ memories, activeStep, recalledId }: MemoryCardsProps) {
    const tilt = (event: React.PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== "mouse") return
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - 0.5) * 14}deg`)
        event.currentTarget.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - 0.5) * -10}deg`)
    }
    const settle = (event: React.PointerEvent<HTMLDivElement>) => {
        event.currentTarget.style.removeProperty("--tilt-y")
        event.currentTarget.style.removeProperty("--tilt-x")
    }

    return (
        <div onPointerMove={tilt} onPointerLeave={settle} className="memory-space">
            <h3 className="mb-10 text-xl font-semibold text-night">{MEMORY_STORY.panelTitle}</h3>
            <ul className="memory-stack">
                {memories.map((memory, index) => (
                    <li
                        key={memory.id}
                        data-saved={memory.step <= activeStep}
                        data-recalled={recalledId === memory.id}
                        style={{ "--index": index } as CSSProperties}
                        className="memory-card"
                    >
                        {memory.text}
                    </li>
                ))}
            </ul>
        </div>
    )
}
