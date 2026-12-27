import type { Metadata } from "next"
import Link from "next/link"
import { Heading } from "@/components/landing/ui/heading"
import { DayStory } from "@/components/site/day-story"
import { Block, PublicPage } from "@/components/site/public-page"

export const metadata: Metadata = {
    title: "Features | Nuravya AI",
    description: "Follow one day with Nuravya: a morning note, reminders, voice calls, companions and a journal that writes itself.",
    alternates: { canonical: "/features" },
}

/** What the story leaves out. Say which plan each one needs. */
const MORE = [
    { title: "A voice made from a recording", text: "Ten seconds of clear speech is enough, with permission from the person speaking.", plan: "Core and Pro", link: { label: "See how it works", href: "/#your-voice" } },
    { title: "Your mood over time", text: "See how your weeks have felt. These are guesses from your words, not a diagnosis.", plan: "Core and Pro", link: { label: "How the guesses work", href: "/science" } },
    { title: "Goals you can come back to", text: "Set one yourself or mention it in a chat, then add notes as you go.", plan: "Every plan", link: { label: "Compare plans", href: "/pricing" } },
    { title: "A way to make it forget", text: "Look through the facts it has saved. Delete one, or delete everything.", plan: "Every plan", link: { label: "How your data is kept", href: "/security" } },
]

export default function FeaturesPage() {
    return (
        <PublicPage hero={<DayStory />} invitation="Your day could start with a hello.">
            <Block className="bg-white">
                <Heading className="max-w-[16ch]">And on the other days.</Heading>
                <ul className="mt-12 grid gap-x-20 md:grid-cols-2">
                    {MORE.map((item) => (
                        <li key={item.title} className="border-t border-night/15 py-8">
                            <h3 className="font-heading text-2xl font-semibold">{item.title}</h3>
                            <p className="mt-2 max-w-[46ch] text-lg leading-relaxed text-night/80">{item.text}</p>
                            <p className="mt-3 flex flex-wrap items-center gap-x-5"><span>{item.plan}</span><Link href={item.link.href} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{item.link.label}</Link></p>
                        </li>
                    ))}
                </ul>
            </Block>
        </PublicPage>
    )
}
