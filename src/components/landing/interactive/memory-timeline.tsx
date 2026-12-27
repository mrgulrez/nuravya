"use client"

import { MEMORY_STORY, type StoryStep } from "../content"
import { Conversation } from "../ui/conversation"
import { MemoryCards } from "./memory-cards"
import { useActiveStep } from "./use-active-step"

const steps: readonly StoryStep[] = MEMORY_STORY.steps
const allMemories = steps.flatMap((step, index) => step.memories.map((memory) => ({ ...memory, step: index })))

export function MemoryTimeline() {
    const { containerRef, active } = useActiveStep<HTMLOListElement>()
    const recalled = steps[active]?.recalls

    return (
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
            <ol ref={containerRef}>
                {steps.map((step, index) => (
                    <li key={step.id} data-step={index} className="flex flex-col justify-center border-l-2 border-hour/25 py-12 pl-6 md:pl-10 lg:min-h-[72vh]">
                        <p className="text-base font-medium text-hour">{step.when}</p>
                        <h3 className="mb-7 mt-1 text-2xl font-semibold text-night">{step.title}</h3>
                        <Conversation lines={step.lines} />
                    </li>
                ))}
            </ol>

            <div>
                <div className="lg:sticky lg:top-[24vh]">
                    <MemoryCards memories={allMemories} activeStep={active} recalledId={recalled} />
                </div>
            </div>
        </div>
    )
}
