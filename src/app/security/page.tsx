import Link from "next/link"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { CipherDemo } from "@/components/site/cipher-demo"
import { Block, PublicPage } from "@/components/site/public-page"

/** Every answer here was checked against the backend. Check again before changing one. */
const READERS = [
    { who: "You", answer: "Yes", why: "Whenever you're signed in." },
    { who: "Another Nuravya user", answer: "No", why: "Every request is checked against the account that's signed in." },
    { who: "Someone with a copy of the database", answer: "Not your messages", why: "Messages and call transcripts are scrambled. Journal entries, goals and saved facts don't have that extra layer yet." },
    { who: "Nuravya's servers", answer: "Yes", why: "They have to read a message to answer it, so they hold the key. This is not end-to-end encryption." },
    { who: "The AI and speech services we use", answer: "What they need", why: "Text or call audio goes to them so they can write or speak a reply. They handle it under their own terms." },
    { who: "Advertisers", answer: "No", why: "We don't sell your conversations. Subscriptions pay for Nuravya." },
]

const FORGET = [
    { what: "One fact", how: "Open the memory panel in chat and delete it." },
    { what: "One conversation", how: "Open Memory and delete it from the list." },
    { what: "Everything it learned", how: "Choose Delete everything in Memory. Your goals and reminders stay until you remove them." },
    { what: "Your whole account", how: "Go to Settings, then Security. Your data and any voice you made are deleted, and a paid plan stops renewing." },
]

const link = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4"

export default function SecurityPage() {
    return (
        <PublicPage
            hero={
                <section className="bg-night pb-20 pt-14 text-white md:pb-28 md:pt-40">
                    <Container>
                        <Heading as="h1" className="mb-10 max-w-[18ch] md:mb-14 md:text-[clamp(2.8rem,5.4vw,4.75rem)]">You tell it personal things. We scramble them.</Heading>
                        <CipherDemo />
                    </Container>
                </section>
            }
        >
            <Block>
                <Heading className="max-w-[14ch]">Who can read what you say?</Heading>
                <dl className="mt-12 md:mt-16">
                    {READERS.map((item) => (
                        <div key={item.who} className="grid gap-x-10 gap-y-1 border-t border-night/15 py-7 md:grid-cols-[1.1fr_0.8fr_1.6fr] md:items-baseline">
                            <dt className="text-lg md:text-xl">{item.who}</dt>
                            <dd className="font-heading text-2xl font-semibold">{item.answer}</dd>
                            <dd className="max-w-[52ch] text-lg leading-relaxed text-night/80">{item.why}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-night/80">We don&apos;t keep recordings of your calls, only the encrypted text. We have no independent security certification. When we earn one, we&apos;ll say so here.</p>
            </Block>

            <Block className="bg-[#DCE6F8]">
                <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
                    <div>
                        <Heading className="max-w-[10ch]">How to make it forget.</Heading>
                        <p className="mt-8 flex flex-col items-start gap-1">
                            <Link href="/privacy" className={link}>Read the privacy policy</Link>
                            <Link href="/contact" className={link}>Report a security problem</Link>
                        </p>
                    </div>
                    <dl className="space-y-8">
                        {FORGET.map((item) => (
                            <div key={item.what}>
                                <dt className="font-heading text-2xl font-semibold">{item.what}</dt>
                                <dd className="mt-1 max-w-[52ch] text-lg leading-relaxed text-night/85">{item.how}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </Block>
        </PublicPage>
    )
}
