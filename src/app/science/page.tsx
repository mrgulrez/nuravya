import Link from "next/link"
import { Heading } from "@/components/landing/ui/heading"
import { Block, PublicPage } from "@/components/site/public-page"

/** Order matters here: this is what happens in one exchange. */
const STEPS = [
    { title: "You say something", text: "Type it or say it. If you're on a call, your speech is turned into text first." },
    { title: "It looks for what matters", text: "Nuravya searches your own saved memories for anything related, such as a name, a plan or a worry you mentioned before." },
    { title: "It answers you", text: "A language model writes the reply using that context and the personality you chose. On a call, it is spoken aloud." },
    { title: "It keeps the useful parts", text: "Every few messages, new facts, goals and things worth following up are saved to your account. You can see saved facts and delete them." },
]

const HELPLINES = [
    { place: "India", line: "Tele-MANAS 14416, or 112 in an emergency" },
    { place: "US and Canada", line: "Call or text 988" },
    { place: "UK and Ireland", line: "Samaritans 116 123" },
]

export default function ApproachPage() {
    return (
        <PublicPage
            title="How Nuravya listens, and where it stops."
            description="A plain explanation of what happens when you talk to it, what it can't do, and where to turn when you need a person."
            invitation="See how it feels for yourself."
        >
            <Block>
                <Heading className="max-w-[18ch]">What happens when you talk.</Heading>
                <ol className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
                    {STEPS.map((step, index) => (
                        <li key={step.title} className="flex gap-6">
                            <span aria-hidden="true" className="landing-display text-5xl text-hour/60">{index + 1}</span>
                            <div>
                                <h3 className="text-2xl font-semibold">{step.title}</h3>
                                <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-night/80">{step.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Block>

            <Block className="bg-[#DCE6F8]">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
                    <Heading className="max-w-[13ch]">What it is not.</Heading>
                    <div className="space-y-6 text-lg leading-relaxed text-night/85 md:text-xl">
                        <p>Nuravya is not a therapist or a medical device. It can&apos;t diagnose, treat or assess anything.</p>
                        <p>It hasn&apos;t been tested in clinical trials, and we don&apos;t claim that it improves any condition.</p>
                        <p>Mood patterns are automated guesses from your words. Read them as a mirror, not a measurement.</p>
                        <p>It can be wrong, and it can misremember. Check anything important.</p>
                    </div>
                </div>
            </Block>

            <Block>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <Heading className="max-w-[14ch]">When you need a person.</Heading>
                        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-night/80">
                            If a text message mentions suicide or self-harm, Nuravya shows helplines straight away. That check is automatic and can miss things. Nobody monitors conversations, so please don&apos;t rely on it in an emergency.
                        </p>
                    </div>
                    <dl className="flex flex-col gap-6 rounded-[2rem] bg-night p-8 text-white md:p-10">
                        {HELPLINES.map((item) => (
                            <div key={item.place}>
                                <dt className="text-white/80">{item.place}</dt>
                                <dd className="mt-1 text-xl font-semibold">{item.line}</dd>
                            </div>
                        ))}
                        <div>
                            <dt className="text-white/80">Anywhere else</dt>
                            <dd className="mt-1 text-xl font-semibold"><a className="underline underline-offset-4" href="https://findahelpline.com" rel="noopener noreferrer" target="_blank">findahelpline.com</a></dd>
                        </div>
                    </dl>
                </div>
                <Link href="/security" className="mt-14 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Read how your data is handled</Link>
            </Block>
        </PublicPage>
    )
}
