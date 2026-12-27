"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { WEARABLE, type DeviceViewCopy } from "../content"
import { DeviceCanvas } from "../device/device-canvas"

const views: readonly DeviceViewCopy[] = WEARABLE.views

/** Turn the pendant over, or put it on its charger, and read what each part does. */
export function DeviceViewer() {
    const [selected, setSelected] = useState(0)
    const view = views[selected]

    return (
        <div className="grid items-center gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
            <div className="device-stage h-[24rem] md:h-[34rem] lg:h-[40rem]">
                <DeviceCanvas view={view.id} label={view.picture} />
            </div>
            <div>
                <div role="group" aria-label="Views of the pendant" className="flex flex-wrap gap-2">
                    {views.map((item, index) => (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={index === selected}
                            onClick={() => setSelected(index)}
                            className={cn(
                                "min-h-11 rounded-full px-5 text-[0.9375rem] font-semibold transition-colors",
                                index === selected ? "bg-night text-white" : "bg-white text-night hover:bg-[#DCE6F8]",
                            )}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
                <div aria-live="polite" className="mt-8 lg:min-h-[21rem]">
                    <h3 className="landing-display max-w-[18ch] text-3xl md:text-4xl">{view.title}</h3>
                    <dl className="mt-6">
                        {view.parts.map((part) => (
                            <div key={part.name} className="border-t border-night/15 py-4">
                                <dt className="font-semibold">{part.name}</dt>
                                <dd className="mt-1 max-w-[42ch] leading-relaxed text-night/80">{part.text}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}
