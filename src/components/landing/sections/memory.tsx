import { MEMORY_STORY } from "../content"
import { MemoryTimeline } from "../interactive/memory-timeline"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Memory() {
    return (
        <section id="memory" className="scroll-mt-20 py-24 md:py-32">
            <Container>
                <Heading className="max-w-[17ch]">{MEMORY_STORY.title}</Heading>
                <p className="mb-6 mt-5 text-lg text-night/80 md:text-xl">{MEMORY_STORY.description}</p>
                <MemoryTimeline />
            </Container>
        </section>
    )
}
