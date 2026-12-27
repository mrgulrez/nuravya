"use client"

import { useState } from "react"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { cn } from "@/lib/utils"

/**
 * One made-up reply, line by line, with what each line was built from. The rules
 * described are the real ones: keep them in step with the backend's
 * services/memory.py and routes/chat.py.
 */
const PARTS = [
    {
        id: "now", text: "Monday? So it's not tomorrow.",
        source: "What you just said", evidence: "They moved my presentation to Monday.", when: "Just now",
        rule: "The latest messages in this chat go along with every reply, up to 20 of them, so it can follow the thread.",
    },
    {
        id: "moment", text: "Is Ravi still doing the numbers,",
        source: "Something you said before", evidence: "Ravi's doing the numbers. I'm doing literally everything else.", when: "Nine days ago, in another chat",
        rule: "It searches your past chats for up to five related moments. Recent ones count for more than old ones.",
    },
    {
        id: "fact", text: "or are you up till 2 again?",
        source: "A fact it saved", evidence: "Works late before a deadline", when: "In your saved memories",
        rule: "Facts are short notes it keeps about you. You can read them all and delete any of them.",
    },
    {
        id: "manner", text: "Be honest.",
        source: "The companion you chose", evidence: "Warm, a little blunt, asks one question at a time", when: "Your companion's personality",
        rule: "This line isn't from your past. It's just how this companion talks, and another would have put it differently.",
    },
] as const

export function ReplyAnatomy() {
    const [chosen, setChosen] = useState(0)
    const part = PARTS[chosen]
    return (
        <section className="bg-white pb-20 pt-14 text-night md:pb-28 md:pt-40">
            <Container>
                <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
                    <Heading as="h1" className="max-w-[13ch] md:text-[clamp(2.8rem,5.4vw,4.75rem)]">Where does a reply come from?</Heading>
                    <p className="max-w-[42ch] text-lg leading-relaxed text-night/80 md:text-xl">Nuravya builds each answer from a few things it knows. Choose a line below to see what was behind it. This chat is made up, but the rules are real.</p>
                </div>

                <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
                    <div className="flex flex-col gap-4">
                        <p className="max-w-[30ch] self-end rounded-3xl rounded-br-md bg-night px-6 py-4 text-lg text-white md:text-xl"><span className="sr-only">You: </span>They moved my presentation to Monday.</p>
                        <div role="group" aria-label="Nuravya's reply, line by line" className="rounded-[2rem] rounded-bl-md bg-peach p-3 md:p-5">
                            {PARTS.map((item, index) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={index === chosen}
                                    onClick={() => setChosen(index)}
                                    className={cn("landing-display block w-full rounded-2xl px-4 py-3 text-left text-[clamp(1.4rem,3.2vw,2.6rem)] leading-[1.15] transition-colors duration-200 motion-reduce:transition-none", index === chosen ? "bg-glow" : "hover:bg-white/60")}
                                >
                                    {item.text}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div aria-live="polite" className="flex flex-col justify-center rounded-[2rem] bg-day p-7 md:p-10 lg:min-h-[25rem]">
                        <h2 className="font-heading text-2xl font-semibold">{part.source}</h2>
                        <p className="mt-5 text-xl leading-snug">{part.evidence}</p>
                        <p className="mt-2 text-night/75">{part.when}</p>
                        <p className="mt-6 border-t border-night/15 pt-6 text-lg leading-relaxed text-night/85">{part.rule}</p>
                    </div>
                </div>
            </Container>
        </section>
    )
}
