import { Plus } from "lucide-react"
import { FAQ_ITEMS } from "@/lib/site.config"
import { QUESTIONS_TITLE } from "../content"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Questions() {
    return (
        <section id="faq" className="scroll-mt-20 pb-24 md:pb-32">
            <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <Heading className="max-w-[10ch]">{QUESTIONS_TITLE}</Heading>
                <div>
                    {FAQ_ITEMS.map((item) => (
                        <details key={item.q} className="group border-b border-hour/25">
                            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-night [&::-webkit-details-marker]:hidden">
                                {item.q}
                                <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
                            </summary>
                            <p className="max-w-[62ch] pb-6 leading-relaxed text-night/85">{item.a}</p>
                        </details>
                    ))}
                </div>
            </Container>
        </section>
    )
}
