import { Heading } from "@/components/landing/ui/heading"
import { Block, PublicPage } from "@/components/site/public-page"

const STAGES = [
    {
        title: "Here today",
        note: "You can use all of this now.",
        items: ["Text chat that remembers", "Live voice calls on Core and Pro", "Characters with their own voice and personality", "Goals, reminders and a nightly journal", "Controls to see and delete what it knows"],
    },
    {
        title: "Working on now",
        note: "Making what exists dependable before adding more.",
        items: ["Smoother calls and faster replies", "Clearer billing and cancellation", "A gentler first conversation for new people", "Better support for screen readers and older phones"],
    },
    {
        title: "Exploring",
        note: "Ideas we believe in. No dates, and some may not happen.",
        items: ["A small wearable pendant", "Connecting your calendar, only if you ask", "More processing on your own device"],
    },
]

export default function RoadmapPage() {
    return (
        <PublicPage
            title="Where we are, and what's next."
            description="No launch theatre. This is what works, what we're improving, and what is still only an idea."
            invitation="Start with what's here today."
        >
            <Block>
                <ol className="flex flex-col gap-20">
                    {STAGES.map((stage) => (
                        <li key={stage.title} className="grid gap-6 lg:grid-cols-2 lg:gap-24">
                            <div>
                                <Heading className="md:text-[clamp(2rem,3.4vw,3rem)]">{stage.title}</Heading>
                                <p className="mt-4 max-w-[40ch] text-lg text-night/80">{stage.note}</p>
                            </div>
                            <ul className="flex flex-col gap-4 text-xl leading-snug">
                                {stage.items.map((item) => <li key={item} className="border-b border-hour/20 pb-4">{item}</li>)}
                            </ul>
                        </li>
                    ))}
                </ol>
            </Block>
        </PublicPage>
    )
}
