import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CLOSING } from "../content"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Closing() {
    return (
        <section className="bg-glow py-28 text-night md:py-44">
            <Container>
                <Heading className="max-w-[12ch] md:text-[clamp(3rem,7vw,6.5rem)]">{CLOSING.title}</Heading>
                <Button asChild size="lg" className="mt-9 rounded-full">
                    <Link href={CLOSING.action.href}>{CLOSING.action.label}</Link>
                </Button>
            </Container>
        </section>
    )
}
