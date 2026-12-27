import { STUDIO } from "../content"
import { CharacterStudio } from "../interactive/character-studio"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Studio() {
    return (
        <section id="studio" className="studio scroll-mt-20 overflow-hidden py-24 text-white md:py-32">
            <Container>
                <Heading className="max-w-[16ch]">{STUDIO.title}</Heading>
                <p className="mb-10 mt-5 max-w-[50ch] text-lg leading-relaxed text-white/90 md:text-xl">{STUDIO.description}</p>
                <CharacterStudio />
            </Container>
        </section>
    )
}
