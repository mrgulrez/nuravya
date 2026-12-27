import Image from "next/image"
import Link from "next/link"
import { ForgetDemo } from "@/components/landing/interactive/forget-demo"
import { Container } from "@/components/landing/ui/container"
import { Conversation } from "@/components/landing/ui/conversation"
import { Heading } from "@/components/landing/ui/heading"
import { FullPhoto } from "@/components/site/full-photo"
import { Block, PublicPage } from "@/components/site/public-page"
import { Button } from "@/components/ui/button"
import { BRAND } from "@/lib/site.config"

const { founder } = BRAND

/** Each belief sits next to the part of the product that shows it. Only add one the app can back up. */
const BELIEFS = [
    {
        title: "Ask before you advise.",
        text: "When something is on your mind, five tips rarely help. One good question often does.",
        proof: (
            <div className="rounded-[2rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(15,29,71,0.45)] md:p-9">
                <h3 className="mb-6 text-xl font-semibold">Example conversation</h3>
                <Conversation
                    lines={[
                        { from: "you", text: "I'm presenting to the whole team on Thursday. I keep rehearsing it in my head." },
                        { from: "nuravya", text: "Which part do you keep going back to?" },
                    ]}
                />
            </div>
        ),
    },
    {
        title: "Remembering needs an off switch.",
        text: "It feels good when someone remembers. It should also be easy to make them forget. You can see the facts Nuravya has saved, and delete one or all of them. Try it here.",
        proof: <ForgetDemo />,
    },
    {
        title: "Know when to step aside.",
        text: "Nuravya is an AI. It can't replace the people in your life, or a professional. If a text message mentions suicide or self-harm, it shows helplines straight away. The check is automatic and can miss things.",
        proof: (
            <div className="rounded-[2rem] bg-night p-7 text-white md:p-9">
                <h3 className="text-xl font-semibold">If you need a person now, in India</h3>
                <dl className="mt-6 grid grid-cols-2 gap-6">
                    <div><dt className="text-white/80">Tele-MANAS</dt><dd className="landing-display mt-1 text-4xl md:text-5xl"><a href="tel:14416" className="underline-offset-8 hover:underline">14416</a></dd></div>
                    <div><dt className="text-white/80">Emergency</dt><dd className="landing-display mt-1 text-4xl md:text-5xl"><a href="tel:112" className="underline-offset-8 hover:underline">112</a></dd></div>
                </dl>
                <Link href="/science#helplines" className="mt-7 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Helplines in other countries</Link>
            </div>
        ),
    },
]

function Opening() {
    return (
        <section className="relative isolate flex min-h-[max(100svh,44rem)] items-end overflow-hidden bg-abyss pb-28 pt-24 text-white lg:min-h-[max(100svh,40rem)] lg:items-center lg:pb-20">
            <div className="absolute inset-x-0 top-0 -z-20 h-[62%] lg:left-auto lg:h-full lg:w-[58%]">
                <Image src="/images/Teams/gulrez-portrait.jpg" alt={`${founder.name}, founder of Nuravya`} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-[50%_30%] lg:object-[50%_60%]" />
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-[38%] -z-10 h-[25%] bg-gradient-to-t from-abyss via-abyss/70 to-transparent lg:inset-y-0 lg:bottom-0 lg:left-[42%] lg:right-auto lg:h-full lg:w-[30%] lg:bg-gradient-to-r lg:via-abyss/60" />
            <Container className="w-full">
                <Heading as="h1" className="max-w-[10ch] text-[clamp(2.3rem,10vw,4rem)] leading-[1.04] lg:text-[clamp(3rem,5.4vw,5.5rem)] lg:leading-[1.02]">Someone should ask how it went.</Heading>
                <p className="mt-5 max-w-[40ch] leading-relaxed md:mt-7 md:text-xl">
                    Nuravya is for the drive home, the night before something big, and the hour when everyone you could call is asleep.
                </p>
                <p className="mt-8 leading-relaxed">
                    <span className="font-semibold">{founder.name}</span>, founder
                    <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="ml-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">LinkedIn</a>
                </p>
            </Container>
        </section>
    )
}

export default function AboutPage() {
    return (
        <PublicPage hero={<Opening />} invitation="So, how did it go?">
            <Block className="bg-white">
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-24">
                    <Heading className="max-w-[14ch]">Most AI is built to make you faster.</Heading>
                    <div className="space-y-6 text-lg leading-relaxed md:text-xl">
                        <p>It writes the email, fixes the code and clears the list. That&apos;s useful, and then the day ends.</p>
                        <p>We wondered what the same technology could do for the rest of it. What if it remembered your dog&apos;s name, asked about the presentation, and had time to hear the answer?</p>
                        <p>That became Nuravya.</p>
                    </div>
                </div>
            </Block>

            <Block className="bg-[#DCE6F8]">
                <Heading className="max-w-[16ch]">What we hold on to.</Heading>
                <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
                    {BELIEFS.map((belief) => (
                        <div key={belief.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-24">
                            <div>
                                <h3 className="landing-display max-w-[16ch] text-3xl leading-tight md:text-4xl">{belief.title}</h3>
                                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-night/85">{belief.text}</p>
                            </div>
                            {belief.proof}
                        </div>
                    ))}
                </div>
            </Block>

            <FullPhoto
                product
                src="/images/pendant/desk.jpg"
                alt="The Nuravya pendant concept on an oak desk, beside a phone showing a Nuravya chat"
                focus="object-[42%_50%]"
                title="Next, something you can wear."
                text="We're designing a small pendant that listens through your day. It's a concept, not a product you can buy yet, and this picture is a computer rendering."
            >
                <Link href="/roadmap" className="mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">See what&apos;s ready and what isn&apos;t</Link>
            </FullPhoto>

            <Block className="bg-white">
                <Heading className="max-w-[16ch]">Talk to the person who builds it.</Heading>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed md:text-xl">
                    Nuravya is an independent product, designed and built by {founder.name}. If something is confusing, broken or missing, please say so.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                    <Button asChild size="lg"><a href={`mailto:${BRAND.email.hello}`}>Email {BRAND.email.hello}</a></Button>
                    <Button asChild size="lg" variant="outline"><a href={founder.linkedin} target="_blank" rel="noopener noreferrer">Gulrez on LinkedIn</a></Button>
                </div>
            </Block>
        </PublicPage>
    )
}
