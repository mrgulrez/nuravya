import { MOMENTS } from "../content"
import { MomentPicker } from "../interactive/moment-picker"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Moments() {
    return (
        <section id="moments" className="scroll-mt-20 py-24 md:py-32">
            <Container>
                <Heading className="max-w-[18ch]">{MOMENTS.title}</Heading>
                <p className="mb-12 mt-5 text-lg text-night/80 md:text-xl">{MOMENTS.description}</p>
                <MomentPicker />
            </Container>
        </section>
    )
}
