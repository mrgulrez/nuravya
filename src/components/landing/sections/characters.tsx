import Link from "next/link"
import { CHARACTERS } from "../content"
import { CharacterCarousel } from "../interactive/character-carousel"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Characters() {
    return (
        <section id="characters" className="scroll-mt-20 overflow-hidden py-24 md:py-32">
            <Container>
                <Heading className="max-w-[16ch]">{CHARACTERS.title}</Heading>
                <p className="mb-14 mt-5 max-w-[52ch] text-lg leading-relaxed text-night/85 md:text-xl">{CHARACTERS.description}</p>
                <CharacterCarousel />
                <Link href="/discover" className="mt-12 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Meet all the companions</Link>
            </Container>
        </section>
    )
}
