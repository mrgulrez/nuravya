import Link from "next/link"
import { Heading } from "@/components/landing/ui/heading"
import { Block, PublicPage } from "@/components/site/public-page"
import { ReplyAnatomy } from "@/components/site/reply-anatomy"

/** Each line describes what the backend does today. Check it there before changing it here. */
const AFTERWARDS = [
    { when: "After each reply", text: "Your message and the answer are encrypted and saved to your account, with a guess at how you were feeling." },
    { when: "Every few messages", text: "It reads back over the recent conversation and notes anything worth keeping: a new fact, a goal, or something to ask about later." },
    { when: "On a call", text: "Your speech is turned into text, and the reply is spoken. The call starts with your saved facts, goals and recent moods, but it doesn't search your older chats." },
    { when: "When you delete a fact", text: "The note is gone. The chat it came from stays until you delete that too, so remove both if you want it forgotten." },
]

const LIMITS = [
    "It isn't a therapist or a medical device. It can't diagnose or treat anything.",
    "It hasn't been tested in clinical trials, and we don't claim it improves any condition.",
    "It can be wrong, and it can misremember. Check anything important.",
]

const HELPLINES = [
    { place: "India", name: "Tele-MANAS", number: "14416" },
    { place: "US and Canada", name: "Call or text", number: "988" },
    { place: "UK and Ireland", name: "Samaritans", number: "116 123" },
]

const link = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4"

export default function HowItWorksPage() {
    return (
        <PublicPage hero={<ReplyAnatomy />} invitation="Now ask it something yourself.">
            <Block>
                <Heading className="max-w-[16ch]">What it does with what you said.</Heading>
                <dl className="mt-12 md:mt-16">
                    {AFTERWARDS.map((item) => (
                        <div key={item.when} className="grid gap-x-16 gap-y-2 border-t border-night/15 py-7 md:grid-cols-[1fr_1.6fr] md:py-9">
                            <dt className="font-heading text-2xl font-semibold">{item.when}</dt>
                            <dd className="max-w-[56ch] text-lg leading-relaxed text-night/85">{item.text}</dd>
                        </div>
                    ))}
                </dl>
                <Link href="/security" className={`${link} mt-4`}>Read how your data is handled</Link>
            </Block>

            <Block className="bg-[#DCE6F8]">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <Heading className="max-w-[14ch]">It guesses. Sometimes it&apos;s wrong.</Heading>
                        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-night/85 md:text-xl">The mood patterns you see come from your words alone. It can&apos;t see your face, and sarcasm can fool it.</p>
                        <ul className="mt-8 max-w-[50ch] space-y-4 text-lg leading-relaxed text-night/85">
                            {LIMITS.map((text) => <li key={text}>{text}</li>)}
                        </ul>
                    </div>
                    <figure className="rounded-[2rem] bg-white p-7 md:p-10">
                        <p className="ml-auto w-fit max-w-[26ch] rounded-3xl rounded-br-md bg-night px-6 py-4 text-lg text-white md:text-xl">Oh great. Another Monday.</p>
                        <dl className="mt-8 grid grid-cols-2 gap-6">
                            <div><dt className="text-night/75">It might guess</dt><dd className="landing-display mt-1 text-3xl md:text-4xl">Joy</dd></div>
                            <div><dt className="text-night/75">You meant</dt><dd className="landing-display mt-1 text-3xl md:text-4xl">Not joy</dd></div>
                        </dl>
                        <figcaption className="mt-8 border-t border-night/15 pt-5 text-night/75">A made-up example of how a guess can miss.</figcaption>
                    </figure>
                </div>
            </Block>

            <section id="helplines" className="scroll-mt-20 bg-night text-white">
                <Block>
                    <div className="grid gap-x-24 gap-y-6 lg:grid-cols-2">
                        <Heading className="max-w-[12ch]">When you need a person.</Heading>
                        <p className="max-w-[50ch] text-lg leading-relaxed text-white/85">If a text message mentions suicide or self-harm, Nuravya shows these helplines straight away. That check is automatic and can miss things. Nobody monitors conversations, so please don&apos;t rely on it in an emergency.</p>
                    </div>
                    <dl className="mt-12 grid gap-10 sm:grid-cols-3">
                        {HELPLINES.map((item) => (
                            <div key={item.place}>
                                <dt className="text-lg text-white/85">{item.place}<br />{item.name}</dt>
                                <dd className="landing-display mt-2 text-5xl md:text-6xl"><a href={`tel:${item.number.replace(" ", "")}`} className="underline-offset-8 hover:underline focus-visible:outline-white">{item.number}</a></dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-12 text-lg leading-relaxed text-white/85">In immediate danger in India, call <a href="tel:112" className="font-semibold text-white underline underline-offset-4 focus-visible:outline-white">112</a>. Anywhere else, find a line at <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4 focus-visible:outline-white">findahelpline.com</a>.</p>
                </Block>
            </section>
        </PublicPage>
    )
}
