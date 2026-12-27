"use client"

import { useState } from "react"
import { Heading } from "@/components/landing/ui/heading"
import { PLANS, type Plan } from "@/lib/site.config"
import { cn } from "@/lib/utils"
import { PLAN_TONE } from "./plan-cards"

const DAYS = 30

/** The cheapest plan that covers a month like this, or null if none does. */
export function planFor(messagesADay: number, minutesADay: number): Plan | null {
    return PLANS.find((plan) => plan.textMessages >= messagesADay * DAYS && plan.voiceMinutes >= minutesADay * DAYS) ?? null
}

function talkTime(minutes: number): string {
    const hours = Math.floor(minutes / 60), rest = minutes % 60
    const parts = [hours && `${hours} ${hours === 1 ? "hour" : "hours"}`, rest && `${rest} minutes`].filter(Boolean)
    return parts.join(" ") || "no"
}

type SliderProps = { id: string; label: string; value: number; max: number; unit: string; onChange: (value: number) => void }

function Slider({ id, label, value, max, unit, onChange }: SliderProps) {
    return (
        <div>
            <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={id} className="text-lg md:text-xl">{label}</label>
                <output htmlFor={id} className="landing-display shrink-0 text-3xl tabular-nums md:text-4xl">{value}</output>
            </div>
            <input id={id} type="range" min={0} max={max} value={value} aria-valuetext={`${value} ${unit}`} onChange={(event) => onChange(Number(event.target.value))} className="mt-3 h-11 w-full cursor-pointer accent-night" />
        </div>
    )
}

export function PlanFinder({ action }: { action: (plan: Plan) => React.ReactNode }) {
    const [messages, setMessages] = useState(15)
    const [minutes, setMinutes] = useState(8)
    const plan = planFor(messages, minutes)
    const shown = plan ?? PLANS[PLANS.length - 1]
    const month = `${(messages * DAYS).toLocaleString("en-IN")} messages and ${talkTime(minutes * DAYS)} ${minutes ? "of calls" : "calls"}`

    return (
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <div>
                <Heading className="max-w-[14ch]">How much do you talk?</Heading>
                <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-night/80">Picture an ordinary day. We&apos;ll find the smallest plan that covers it.</p>
                <div className="mt-10 space-y-8">
                    <Slider id="messages" label="Messages you'd send in a day" value={messages} max={170} unit="messages" onChange={setMessages} />
                    <Slider id="minutes" label="Minutes you'd spend on calls in a day" value={minutes} max={30} unit="minutes" onChange={setMinutes} />
                </div>
            </div>
            <div className={cn("flex flex-col justify-between gap-8 rounded-[2rem] p-8 transition-colors duration-300 motion-reduce:transition-none md:p-10", PLAN_TONE[shown.id].card)}>
                <div aria-live="polite">
                    <p className="text-lg">In a month, that&apos;s about {month}.</p>
                    <p className="landing-display mt-6 text-4xl leading-[1.05] md:text-5xl">{plan ? `${plan.shortName} covers it.` : "That's more than Pro."}</p>
                    <p className="mt-4 text-lg leading-relaxed">
                        {plan ? (plan.price ? `${plan.priceLabel} a month.` : "You don't need to pay for that.") : `Pro has the most, with ${shown.textMessages.toLocaleString("en-IN")} messages and ${shown.talkTime} of calls. Whatever runs out pauses until next month.`}
                    </p>
                </div>
                {action(shown)}
            </div>
        </div>
    )
}
