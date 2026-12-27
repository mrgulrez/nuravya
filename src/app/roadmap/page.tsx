import { Check } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { NotifyForm } from "@/components/landing/interactive/notify-form"
import { ChatPhone } from "@/components/landing/phone/chat-phone"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { FullPhoto } from "@/components/site/full-photo"
import { Block, PublicPage } from "@/components/site/public-page"

const STAGES = [
    { id: "ready", label: "Ready today" },
    { id: "building", label: "Being built" },
    { id: "ideas", label: "Only ideas so far" },
] as const

/** Only list what someone can open and use right now. */
const READY = [
    { title: "Text chat that remembers", text: "Tell it something on Monday and pick it up again on Thursday. Free for your first 100 messages each month.", link: { label: "Start a chat", href: "/chat" } },
    { title: "Voice calls", text: "Talk out loud, with your hands free. Comes with Core and Pro.", link: { label: "Compare plans", href: "/pricing" } },
    { title: "Companions with their own character", text: "Choose one, or write your own and decide how they talk to you.", link: { label: "Meet them", href: "/discover" } },
    { title: "A voice you choose", text: "Make a voice from a ten-second recording, with permission from the person speaking. Comes with Core and Pro.", link: { label: "See how it works", href: "/#your-voice" } },
    { title: "Goals, reminders and a journal", text: "Set a goal, ask for a reminder, and read back what kind of day it was.", link: { label: "See the features", href: "/features" } },
    { title: "A way to make it forget", text: "See the facts it has saved about you. Delete one, or delete everything.", link: { label: "How your data is kept", href: "/security" } },
]

/** Newest first. Add an entry only once it is live, and retire old ones. */
const FINISHED = {
    month: "December 2026",
    items: [
        "Your past conversations now open on phones",
        "If a message doesn't send, you see why and can send it again",
        "Calls start about three seconds sooner",
        "Check-in messages stay off until you turn them on",
        "Making a voice from a recording works again",
    ],
}

const BUILDING = [
    { title: "Smoother calls, faster replies", text: "Fewer gaps between what you say and what you hear back." },
    { title: "Clearer billing", text: "Seeing what you pay, and cancelling, without having to ask." },
    { title: "An easier first conversation", text: "Less to work out when you arrive with something on your mind." },
    { title: "Better on every phone", text: "Including older ones, and phones used with a screen reader." },
]

const IDEAS = [
    { title: "Knowing your calendar", text: "So it can ask how the interview went. Only if you connect it, and you could disconnect it any time." },
    { title: "More on your own device", text: "Doing more of the work on your phone, so less has to leave it." },
]

/** Finished towers, half-built ones, and open sky: the photo is the roadmap. */
function Opening() {
    return (
        <section className="relative isolate flex min-h-[max(100svh,42rem)] flex-col overflow-hidden bg-[linear-gradient(to_right,#BFC6E0,#D6D6E5_26%,#E4E0E8_50%,#F0E5EA_73%,#FAEAE6)] pt-14 md:pt-32">
            <div className="absolute inset-x-0 bottom-0 -z-10 h-[52%] [mask-image:linear-gradient(to_bottom,transparent,black_22%)] lg:h-auto lg:aspect-[1920/726]">
                <Image src="/images/city/mumbai-day.jpg" alt="The Mumbai skyline from the sea. Some towers are finished, and others are still going up with cranes on top." fill priority sizes="(min-width: 1024px) 100vw, 200vw" className="object-cover object-[72%_50%]" />
            </div>
            <Container className="w-full">
                <Heading as="h1" className="max-w-[15ch] text-[clamp(2.4rem,10vw,4rem)] leading-[1.04] lg:text-[clamp(3rem,5vw,5rem)] lg:leading-[1.02]">Some of it stands. Some is still going up.</Heading>
                <p className="mt-5 max-w-[44ch] text-lg leading-relaxed md:text-xl">What you can use in Nuravya today, what we&apos;re building, and what is only an idea.</p>
                <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2.5">
                    {STAGES.map((stage) => (
                        <a key={stage.id} href={`#${stage.id}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold transition-colors hover:bg-night hover:text-white">{stage.label}</a>
                    ))}
                </nav>
            </Container>
        </section>
    )
}

export default function RoadmapPage() {
    return (
        <PublicPage hero={<Opening />} invitation="What should go up next?" invitationAction={{ label: "Tell us", href: "/contact" }}>
            <section id="ready" className="scroll-mt-20 py-20 md:py-28">
                <Container className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
                    <div>
                        <div className="lg:sticky lg:top-28">
                            <Heading>Ready today</Heading>
                            <p className="mt-4 max-w-[36ch] text-lg leading-relaxed text-night/80">You can open all of this now, in your browser.</p>
                            <ChatPhone
                                time="7:40"
                                day="Thursday"
                                lines={[
                                    { from: "nuravya", text: "You had the interview at four. How did it go?" },
                                    { from: "you", text: "They asked the one question I practised." },
                                ]}
                                className="mt-12 hidden lg:block"
                            />
                        </div>
                    </div>
                    <ul>
                        {READY.map((item) => (
                            <li key={item.title} className="border-b border-night/15 py-7 first:pt-0 last:border-0">
                                <h3 className="font-heading text-2xl font-semibold">{item.title}</h3>
                                <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-night/80">{item.text}</p>
                                <Link href={item.link.href} className="mt-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{item.link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            <div id="building" className="scroll-mt-20 bg-white">
                <Block>
                    <Heading>Being built</Heading>
                    <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-night/80">We&apos;re making what exists dependable before adding more. No dates here, because we would rather be right than early.</p>
                    <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
                        <ul className="grid content-start gap-x-12 gap-y-10 sm:grid-cols-2">
                            {BUILDING.map((item) => (
                                <li key={item.title}>
                                    <h3 className="text-xl font-semibold">{item.title}</h3>
                                    <p className="mt-2 max-w-[34ch] leading-relaxed text-night/80">{item.text}</p>
                                </li>
                            ))}
                        </ul>
                        <section aria-labelledby="finished" className="rounded-[2rem] bg-peach p-7 md:p-9">
                            <h3 id="finished" className="text-xl font-semibold">Just finished, {FINISHED.month}</h3>
                            <ul className="mt-5 space-y-4">
                                {FINISHED.items.map((item) => (
                                    <li key={item} className="flex gap-3 leading-snug"><Check size={20} className="mt-0.5 shrink-0" aria-hidden="true" />{item}</li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </Block>
            </div>

            <div id="ideas" className="bg-abyss text-white">
                <Container className="pb-14 pt-20 md:pt-28">
                    <Heading>Only ideas so far</Heading>
                    <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-white/85">We believe in these, but they have no dates and some may never happen.</p>
                    <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-20">
                        {IDEAS.map((idea) => (
                            <li key={idea.title}>
                                <h3 className="text-2xl font-semibold">{idea.title}</h3>
                                <p className="mt-2 max-w-[42ch] text-lg leading-relaxed text-white/85">{idea.text}</p>
                            </li>
                        ))}
                    </ul>
                </Container>
                <FullPhoto
                    product
                    src="/images/pendant/night.jpg"
                    alt="A computer rendering of the pendant on its charging pad, beside a phone on a Nuravya call"
                    title="A pendant, so your phone can stay away."
                    text="The furthest along of our ideas. We're still designing it. This picture is a computer rendering and the design may change."
                    focus="object-[53%_50%]"
                    className="max-md:min-h-[64rem]"
                >
                    <div className="mt-8"><NotifyForm onDark /></div>
                </FullPhoto>
            </div>
        </PublicPage>
    )
}
