"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { MOMENTS, type Moment } from "../content"
import { ChatPhone } from "../phone/chat-phone"

const items: readonly Moment[] = MOMENTS.items

export function MomentPicker() {
    const [selected, setSelected] = useState(0)
    const tabs = useRef<(HTMLButtonElement | null)[]>([])
    const moment = items[selected]

    const onKeyDown = (event: React.KeyboardEvent) => {
        const last = items.length - 1
        const next = {
            ArrowRight: selected === last ? 0 : selected + 1,
            ArrowLeft: selected === 0 ? last : selected - 1,
            Home: 0,
            End: last,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        setSelected(next)
        tabs.current[next]?.focus()
    }

    return (
        <div className="rounded-[2rem] bg-white p-5 md:p-10">

            <div role="tablist" aria-label="Moments" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
                {items.map((item, index) => (
                    <button
                        key={item.id}
                        ref={(node) => { tabs.current[index] = node }}
                        type="button"
                        role="tab"
                        id={`moment-tab-${item.id}`}
                        aria-selected={index === selected}
                        aria-controls="moment-panel"
                        tabIndex={index === selected ? 0 : -1}
                        onClick={() => setSelected(index)}
                        className={cn(
                            "min-h-11 rounded-full px-4 text-[0.9375rem] font-semibold transition-colors md:px-6",
                            index === selected ? "bg-night text-white" : "bg-day text-night hover:bg-[#DCE6F8]",
                        )}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div
                role="tabpanel"
                id="moment-panel"
                aria-labelledby={`moment-tab-${moment.id}`}
                className="mt-6 grid items-center gap-8 md:mt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14"
            >
                <div className="relative isolate flex h-[30rem] justify-center overflow-hidden rounded-3xl pt-10 md:h-[34rem]">
                    <Image key={moment.photo} src={`/images/city/mumbai-${moment.photo}.jpg`} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover" />
                    <ChatPhone key={moment.id} time={moment.time} lines={moment.lines} />
                    {moment.photo === "day" && (
                        <p className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 text-xs text-white">
                            Photo: <a href="https://commons.wikimedia.org/wiki/File:BackBay_skyline.jpg" className="underline">Shaunak Modi</a>, <a href="https://creativecommons.org/licenses/by/4.0/" className="underline">CC BY 4.0</a>
                        </p>
                    )}
                </div>
                <div>
                    <h3 className="landing-display max-w-[16ch] text-3xl text-night md:text-[2.75rem] md:leading-[1.08]">{moment.title}</h3>
                    <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-night/80 md:text-xl">{moment.story}</p>
                </div>
            </div>
        </div>
    )
}
