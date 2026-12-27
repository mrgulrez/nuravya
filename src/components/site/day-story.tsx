"use client"

import Link from "next/link"
import { CallPhone } from "@/components/landing/phone/call-phone"
import { ChatBox, ChatHeader, ChatPhone } from "@/components/landing/phone/chat-phone"
import { Phone } from "@/components/landing/phone/phone"
import { useActiveStep } from "@/components/landing/interactive/use-active-step"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { findCompanion } from "@/lib/companions"
import { cn } from "@/lib/utils"

const silent = () => 0

function BriefingPhone() {
    return (
        <Phone time="7:30">
            <ChatHeader />
            <div className="flex flex-1 flex-col justify-end px-5 pb-5">
                <p className="landing-display text-[1.6rem] leading-[1.08]">What&apos;s on your mind?</p>
                <p className="mt-3 text-sm leading-relaxed text-night/80">Good morning, Asha. Today&apos;s the interview you practised for. You said the first five minutes worry you most.</p>
                <div className="mt-4 flex flex-col items-start gap-1.5 text-[0.8125rem] font-medium">
                    {["Ask me about my day", "I have something big coming up"].map((text) => <span key={text} className="rounded-full bg-white px-3.5 py-2 ring-1 ring-stone-300">{text}</span>)}
                </div>
            </div>
            <ChatBox />
        </Phone>
    )
}

function JournalPhone() {
    return (
        <Phone time="7:30">
            <div className="flex-1 px-4 pt-3">
                <p className="landing-display px-1 text-2xl">Journal</p>
                <div className="mt-4 rounded-2xl bg-white p-4">
                    <p className="text-sm font-semibold text-hour">Thursday 12 March</p>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed">You were nervous this morning and proud by the evening. The interview went better than the one in your head. You laughed about the train, and you called your dad.</p>
                    <p className="mt-4 text-[0.8125rem] text-night/75">Feeling relieved</p>
                    <p className="mt-0.5 text-[0.8125rem] text-night/75">You talked about interview, family</p>
                </div>
            </div>
        </Phone>
    )
}

/**
 * One day, in order. Each sky starts where the last one ended, and changes only
 * near the edges so the words always sit on a steady colour.
 */
const DAY = [
    {
        id: "morning", time: "Thursday, 7:30 AM", title: "It already knows what today is.",
        text: "Open the app to a short note drawn from your goals, reminders and recent chats. You don't have to explain yourself again.",
        phone: <BriefingPhone />, sky: "linear-gradient(#FFE3C4, #FFEBD6 45%, #DCE9FB)",
    },
    {
        id: "afternoon", time: "1:15 PM", title: "Say it once. It keeps track.",
        text: "Ask for a reminder or mention a goal while you're chatting, and Nuravya saves it. Reminders come to your phone if you use the app, or by email if you don't.",
        phone: (
            <ChatPhone
                time="1:15"
                day="Today, 1:15 pm"
                lines={[
                    { from: "you", text: "It went well!! Remind me to call Dad at seven." },
                    { from: "nuravya", text: "I knew that first question would be fine. He'll want every detail." },
                    { from: "nuravya", text: "Reminder set! I'll remind you about \"Call Dad\" on 12 March at 7:00 PM." },
                ]}
            />
        ),
        sky: "linear-gradient(#DCE9FB, #E6EFFC 45%, #FBDDB8)",
    },
    {
        id: "evening", time: "6:05 PM", title: "Call when typing is too much.",
        text: "Talk out loud on the way home. It already knows your goals and the facts you've shared, so you can start in the middle. Calls come with Core and Pro.",
        phone: <CallPhone name="Nuravya" speaking={false} getVoice={silent} time="6:05" length="12:04" />,
        sky: "linear-gradient(#FBDDB8, #FFC98F 50%, #FFC08A calc(100% - 9rem), #8C7FB0)",
    },
    {
        id: "night", time: "9:20 PM", title: "Some nights you need a different voice.",
        text: "Switch to a companion who's blunt, or patient, or funny in two languages. Choose from eight, or write your own.",
        link: { label: "Meet the companions", href: "/discover" },
        phone: (
            <ChatPhone
                time="9:20"
                day="Today, 9:20 pm"
                companion={findCompanion("nova")}
                lines={[
                    { from: "you", text: "Be honest. Should I message them tonight?" },
                    { from: "nuravya", text: "No. Write the thank-you now and send it at nine tomorrow. What's your first line?" },
                ]}
            />
        ),
        sky: "linear-gradient(#8C7FB0, #16265A 9rem, #0A1435 calc(100% - 9rem), #3B4A80)", dark: true,
    },
    {
        id: "next-morning", time: "Friday, 7:30 AM", title: "Wake up to a page you didn't write.",
        text: "Overnight, Thursday's conversations became a short journal entry. Read it back in a month and you'll remember the train.",
        phone: <JournalPhone />, sky: "linear-gradient(#3B4A80, #FFE3C4 9rem, #FFD9A8)",
    },
]

export function DayStory() {
    const { containerRef, active } = useActiveStep<HTMLDivElement>()
    return (
        <div ref={containerRef} className="relative text-night">
            {DAY.map((moment, index) => {
                const first = index === 0
                return (
                    <section key={moment.id} id={moment.id} data-step={index} style={{ background: moment.sky }} className={cn("flex items-center py-44 lg:min-h-svh", first && "pt-14 md:pt-36 lg:pb-36", moment.dark && "text-white")}>
                        <Container className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
                            <div>
                                {first && (
                                    <div className="mb-14 lg:mb-16">
                                        <Heading as="h1" className="max-w-[12ch] text-[clamp(2.6rem,11vw,4.5rem)] leading-[1.02] lg:text-[clamp(3.25rem,5.6vw,5.5rem)] lg:leading-[1]">One day with Nuravya.</Heading>
                                        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed md:text-xl">Follow Asha from an early interview to the next morning. Asha and these conversations are made up. The features are real.</p>
                                    </div>
                                )}
                                <p className="text-lg font-semibold tabular-nums">{moment.time}</p>
                                <Heading className={cn("mt-3 max-w-[14ch]", first && "text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] lg:max-w-[20ch]")}>{moment.title}</Heading>
                                <p className="mt-5 max-w-[42ch] text-lg leading-relaxed md:text-xl">{moment.text}</p>
                                {moment.link && <Link href={moment.link.href} className={cn("mt-3 inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4", moment.dark && "focus-visible:outline-white")}>{moment.link.label}</Link>}
                            </div>
                            <div className="flex justify-center lg:hidden">{moment.phone}</div>
                        </Container>
                    </section>
                )
            })}

            {/* On wide screens one phone stays put while the day moves behind it. The words above say what it shows. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
                <Container className="grid h-full grid-cols-[1.15fr_1fr] gap-20">
                    <div className="col-start-2">
                        <div className="sticky top-0 grid h-svh min-h-[46rem] place-content-center pt-14">
                            {DAY.map((moment, index) => (
                                <div key={moment.id} className={cn("col-start-1 row-start-1 transition-[opacity,visibility] duration-500 motion-reduce:transition-none", index === active ? "visible opacity-100" : "invisible opacity-0")}>{moment.phone}</div>
                            ))}
                        </div>
                    </div>
                </Container>
            </div>
        </div>
    )
}
