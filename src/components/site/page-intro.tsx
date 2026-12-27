import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { cn } from "@/lib/utils"

type PageIntroProps = { title: string; description: string; children?: React.ReactNode; className?: string }

/** The opening of every inner page: one statement, one explanation. The header floats over its top space. */
export function PageIntro({ title, description, children, className }: PageIntroProps) {
    return (
        <section className={cn("bg-white pb-16 pt-14 text-night md:pb-24 md:pt-44", className)}>
            <Container className="grid items-end gap-x-16 gap-y-7 lg:grid-cols-[1.5fr_1fr]">
                <Heading as="h1" className="max-w-[16ch] md:text-[clamp(2.8rem,5.4vw,4.75rem)]">{title}</Heading>
                <div>
                    <p className="max-w-[46ch] text-lg leading-relaxed text-night/80 md:text-xl">{description}</p>
                    {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
                </div>
            </Container>
        </section>
    )
}
