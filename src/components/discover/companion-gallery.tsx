"use client"

import { Pause, Play } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useVoicePreview } from "@/components/landing/interactive/use-voice-preview"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { saveCompanionDraft } from "@/lib/character-draft"
import { COMPANIONS, OPENERS, type Companion } from "@/lib/companions"
import { cn } from "@/lib/utils"

/** One message, answered by everyone, so people choose by the reply they'd want. */
export function CompanionGallery() {
    const router = useRouter()
    const [opener, setOpener] = useState<(typeof OPENERS)[number]>(OPENERS[0])
    const { playingId, failed, toggle } = useVoicePreview()

    const talkTo = (companion: Companion) => {
        saveCompanionDraft(companion, opener.text)
        router.push("/chat")
    }

    return (
        <section className="bg-white pb-20 pt-10 md:pb-28 md:pt-36">
            <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
                <div>
                    <div className="lg:sticky lg:top-32">
                        <Heading as="h1" className="max-w-[11ch] text-[clamp(2.4rem,10vw,4rem)] leading-[1.04] lg:text-[clamp(3rem,4.8vw,4.75rem)] lg:leading-[1.02]">Who do you feel like talking to?</Heading>
                        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-night/80 md:text-xl">Say one thing. Eight AI companions each answer in their own way.</p>
                        <div role="group" aria-label="Choose what to say" className="mt-8 flex flex-col items-start gap-2.5">
                            {OPENERS.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={item.id === opener.id}
                                    onClick={() => setOpener(item)}
                                    className={cn("min-h-12 rounded-3xl rounded-br-md px-5 py-3 text-left text-[1.0625rem] font-medium leading-snug transition-colors", item.id === opener.id ? "bg-night text-white" : "bg-day hover:bg-[#DCE6F8]")}
                                >
                                    {item.text}
                                </button>
                            ))}
                        </div>
                        <p className="mt-6 max-w-[42ch] text-[0.9375rem] leading-relaxed text-night/75">These answers are written examples. In a real chat, each reply is made for you and will differ.</p>
                        <p role="status" className="mt-2 font-medium text-red-700">{failed ? "That voice didn't play. Check your connection and try again." : ""}</p>
                    </div>
                </div>

                <ul aria-label={`Answers to: ${opener.text}`} className="flex flex-col gap-9">
                    {COMPANIONS.map((companion) => {
                        const isPlaying = playingId === companion.id
                        const Icon = isPlaying ? Pause : Play
                        return (
                            <li key={companion.id} className="grid grid-cols-[auto_1fr] gap-x-3 md:gap-x-4">
                                <span aria-hidden="true" style={{ background: companion.color }} className="landing-display grid size-11 place-items-center rounded-full text-lg md:size-14 md:text-2xl">{companion.name[0]}</span>
                                <div className="min-w-0">
                                    <h2 className="flex flex-wrap items-baseline gap-x-2.5 leading-snug">
                                        <Link href={`/discover/${companion.id}`} className="text-xl font-semibold underline-offset-4 hover:underline">{companion.name}</Link>
                                        <span className="text-[0.9375rem] text-night/75">{companion.manner}</span>
                                    </h2>
                                    <p key={opener.id} style={{ background: companion.color }} className="mt-2.5 w-fit max-w-[36ch] rounded-3xl rounded-tl-md px-5 py-3.5 text-lg leading-snug transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none md:text-xl">{companion.replies[opener.id]}</p>
                                    <div className="mt-1.5 flex flex-wrap items-center gap-x-5">
                                        <button type="button" onClick={() => talkTo(companion)} className="min-h-11 font-semibold underline underline-offset-4">Reply to {companion.name}</button>
                                        <button type="button" onClick={() => void toggle({ ...companion.voice, id: companion.id })} className="inline-flex min-h-11 items-center gap-2 font-semibold text-night/80 hover:text-night">
                                            <Icon size={14} fill="currentColor" aria-hidden="true" />{isPlaying ? "Pause" : "Hear"} the voice<span className="sr-only"> of {companion.name}</span>
                                        </button>
                                    </div>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </Container>
        </section>
    )
}
