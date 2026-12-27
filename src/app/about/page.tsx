import Image from "next/image"
import { Heading } from "@/components/landing/ui/heading"
import { Block, PublicPage } from "@/components/site/public-page"
import { BRAND } from "@/lib/site.config"

const BELIEFS = [
    { title: "Listening comes first", text: "We'd rather Nuravya asks one good question than gives you five pieces of advice." },
    { title: "Memory is a kindness, with an off switch", text: "Being remembered feels good. Being able to erase it matters just as much." },
    { title: "Time in the app is not the goal", text: "If a chat helps you close your phone and call a friend, it did its job." },
    { title: "Say what it is", text: "Nuravya is an AI. It won't replace the people in your life, or a professional when you need one." },
]

export default function AboutPage() {
    return (
        <PublicPage
            title="It started with a simple thought. People need to be heard."
            description="Not analyzed, not pitched to, not optimized. Just heard."
            invitation="Tell it about your day."
        >
            <Block>
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className="space-y-7 text-xl leading-relaxed">
                    <p>Most AI is built to make you faster. It writes the email, fixes the code and clears the list.</p>
                    <p>We wondered what the same technology could do for the other part of the day. The drive home. The night before something big. The hour when everyone you could call is asleep.</p>
                    <p>What if it remembered your dog&apos;s name, asked how the presentation went, and had time to hear the answer? That became Nuravya.</p>
                </div>
                <Image src="/images/city/mumbai-night.jpg" alt="Mumbai at night from above, its streets and windows lit" width={2200} height={1467} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-3xl object-cover" />
                </div>
            </Block>

            <Block className="bg-[#DCE6F8]">
                <Heading className="max-w-[16ch]">What we hold on to.</Heading>
                <dl className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
                    {BELIEFS.map((belief) => (
                        <div key={belief.title}>
                            <dt className="text-2xl font-semibold">{belief.title}</dt>
                            <dd className="mt-3 max-w-[46ch] text-lg leading-relaxed text-night/80">{belief.text}</dd>
                        </div>
                    ))}
                </dl>
            </Block>

            <Block>
                <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
                    <Image src="/images/Teams/Gulrez.png" alt="Gulrez Alam" width={320} height={320} className="size-52 rounded-full object-cover md:size-72" />
                    <div>
                        <Heading className="md:text-[clamp(2rem,3.4vw,3rem)]">Built by Gulrez Alam.</Heading>
                        <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-night/80">
                            Nuravya is an independent product, designed and built by its founder.
                        </p>
                        <a href={`mailto:${BRAND.email.hello}`} className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{BRAND.email.hello}</a>
                    </div>
                </div>
            </Block>
        </PublicPage>
    )
}
