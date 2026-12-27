import { Check, PhoneOff } from "lucide-react"
import { COMPANIONS } from "@/lib/companions"
import { EVERY_PLAN, PLANS, type Plan, type PlanId } from "@/lib/site.config"
import { cn } from "@/lib/utils"

/** Each plan keeps its colour everywhere it appears. */
export const PLAN_TONE: Record<PlanId, { card: string; line: string; check: string }> = {
    free: { card: "bg-white text-night", line: "border-night/15", check: "text-hour" },
    core: { card: "bg-night text-white", line: "border-white/20", check: "text-glow" },
    pro: { card: "bg-glow text-night", line: "border-night/25", check: "text-night" },
}

const bubble = "w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-snug"

/** Free is a chat. */
function ChatPicture() {
    return (
        <>
            <p className={cn(bubble, "ml-auto rounded-br-md bg-night text-white")}>Got a minute?</p>
            <p className={cn(bubble, "mt-2.5 rounded-bl-md bg-peach text-night")}>Always. What&apos;s going on?</p>
        </>
    )
}

/** Core is a call. */
function CallPicture() {
    return (
        <div className="flex items-center gap-4 rounded-3xl bg-white/10 p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#FFD9A8] text-xl font-semibold text-night">A</span>
            <span className="leading-tight"><span className="block font-semibold">Aria</span><span className="text-sm tabular-nums text-glow">12:48</span></span>
            <span className="ml-auto flex h-9 items-center gap-1">
                {[35, 70, 45, 100, 60, 85, 40].map((height, index) => <span key={index} style={{ height: `${height}%` }} className="w-1 rounded-full bg-glow" />)}
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#D92D20] text-white"><PhoneOff size={18} /></span>
        </div>
    )
}

/** Pro is a week with many calls in it. */
function WeekPicture() {
    const calls = [["aria", "Mon", 42], ["nova", "Tue", 18], ["sage", "Wed", 55], ["aria", "Thu", 30], ["kabir", "Fri", 64]] as const
    return (
        <div className="flex h-full items-end justify-between gap-2">
            {calls.map(([id, day, minutes]) => {
                const companion = COMPANIONS.find((item) => item.id === id)
                return (
                    <span key={day} className="flex flex-1 flex-col items-center gap-1.5 text-sm">
                        <span style={{ height: `${minutes * 1.25}px` }} className="flex min-h-7 w-full items-start justify-center rounded-xl bg-night pt-1 text-sm font-semibold text-white">{companion?.name[0]}</span>
                        {day}
                    </span>
                )
            })}
        </div>
    )
}

const PICTURES: Record<PlanId, () => React.ReactNode> = { free: ChatPicture, core: CallPicture, pro: WeekPicture }

type PlanCardsProps = { current?: string | null; action: (plan: Plan) => React.ReactNode }

/** The three plans, used on the homepage and the pricing page. */
export function PlanCards({ current, action }: PlanCardsProps) {
    return (
        <>
            <div className="grid gap-5 lg:grid-cols-3">
                {PLANS.map((plan) => {
                    const tone = PLAN_TONE[plan.id]
                    const Picture = PICTURES[plan.id]
                    return (
                        <article key={plan.id} aria-labelledby={`plan-${plan.id}`} className={cn("flex flex-col rounded-[2rem] p-7 md:p-9", tone.card)}>
                            <div aria-hidden="true" className="flex h-28 flex-col justify-center">{Picture()}</div>

                            <div className="mt-8 flex min-h-8 items-center justify-between gap-3">
                                <h3 id={`plan-${plan.id}`} className="text-2xl font-semibold">{plan.shortName}</h3>
                                {current === plan.id && <span className={cn("rounded-full border px-3 py-1 text-sm font-semibold", tone.line)}>Your plan</span>}
                            </div>
                            <p className="mt-1 text-lg">{plan.description}</p>
                            <p className="mt-6 flex items-baseline gap-2">
                                <span className="landing-display text-[3.25rem] leading-none">{plan.priceLabel}</span>
                                <span>{plan.price ? "a month" : "no card needed"}</span>
                            </p>

                            <div className="mt-7">{action(plan)}</div>

                            <dl className={cn("mt-8 border-t", tone.line)}>
                                <div className={cn("flex items-baseline justify-between gap-4 border-b py-3.5", tone.line)}>
                                    <dt>Calls each month</dt><dd className="text-right font-semibold">{plan.talkTime}</dd>
                                </div>
                                <div className={cn("flex items-baseline justify-between gap-4 border-b py-3.5", tone.line)}>
                                    <dt>Messages each month</dt><dd className="font-semibold">{plan.textMessages.toLocaleString("en-IN")}</dd>
                                </div>
                            </dl>
                            <ul className="mt-5 flex flex-col gap-3">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex gap-3 leading-snug">
                                        <Check size={18} aria-hidden="true" className={cn("mt-0.5 shrink-0", tone.check)} />{feature}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    )
                })}
            </div>

            <div className="mt-5 rounded-[2rem] bg-white p-7 text-night md:p-9 lg:flex lg:items-baseline lg:gap-10">
                <h3 className="shrink-0 text-xl font-semibold">On every plan</h3>
                <ul className="mt-4 grid flex-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
                    {EVERY_PLAN.map((item) => <li key={item} className="leading-snug">{item}</li>)}
                </ul>
            </div>
        </>
    )
}
