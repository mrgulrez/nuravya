import Image from "next/image"
import { MANIFESTO } from "../content"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Manifesto() {
    return (
        <section className="relative isolate flex min-h-[26rem] items-center overflow-hidden bg-abyss py-20 text-white md:min-h-[32rem]">
            <Image src="/images/city/mumbai-night.jpg" alt="Mumbai at night from above, its streets and windows lit" fill sizes="100vw" className="-z-20 object-cover object-bottom" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-abyss/75 md:bg-transparent md:bg-gradient-to-r md:from-abyss md:from-20% md:via-abyss/80 md:to-abyss/10" />
            <Container className="w-full">
                <Heading className="max-w-[12ch]">{MANIFESTO.title}</Heading>
                <p className="mt-6 max-w-[38ch] text-lg leading-relaxed md:text-xl">{MANIFESTO.text}</p>
            </Container>
        </section>
    )
}
