import Link from "next/link"
import { PRIVACY } from "../content"
import { ForgetDemo } from "../interactive/forget-demo"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Privacy() {
    return (
        <section id="privacy" className="scroll-mt-20 bg-[#DCE6F8] py-24 md:py-32">
            <Container>
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <Heading className="max-w-[14ch]">{PRIVACY.title}</Heading>
                        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-night/85 md:text-xl">{PRIVACY.description}</p>
                    </div>
                    <ForgetDemo />
                </div>
                <dl className="mt-20 grid gap-10 md:grid-cols-3 md:gap-14">
                    {PRIVACY.promises.map((promise) => (
                        <div key={promise.title}>
                            <dt className="text-xl font-semibold text-night">{promise.title}</dt>
                            <dd className="mt-2 max-w-[40ch] leading-relaxed text-night/80">{promise.text}</dd>
                        </div>
                    ))}
                </dl>
                <Link href={PRIVACY.link.href} className="mt-10 inline-flex min-h-11 items-center font-semibold text-night underline underline-offset-4">
                    {PRIVACY.link.label}
                </Link>
            </Container>
        </section>
    )
}
