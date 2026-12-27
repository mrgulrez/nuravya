import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HERO } from "../content"
import { ProductPreview } from "../interactive/product-preview"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Hero() {
    return (
        <section className="bg-white pb-20 pt-8 text-night md:pb-28 md:pt-32">
            <Container>
                {/* The site header is hidden on phones, so the brand needs a place here. */}
                <p className="mb-10 flex items-center gap-2.5 text-xl font-semibold md:hidden">
                    <Image src="/images/NuravyaLogo.svg" alt="" width={28} height={28} priority />
                    Nuravya
                </p>
                <Heading as="h1" className="whitespace-pre-line md:text-[clamp(2.9rem,6vw,5.5rem)]">{HERO.title}</Heading>
                <div className="mt-7 grid items-start gap-x-16 md:mt-9 lg:grid-cols-[1.2fr_1fr]">
                    <p className="max-w-[46ch] text-lg leading-relaxed text-night/80 md:text-xl">{HERO.description}</p>
                    <div>
                        <div className="mt-7 lg:mt-0 flex flex-wrap gap-3">
                            <Button asChild size="lg"><Link href={HERO.primary.href}>{HERO.primary.label}</Link></Button>
                            <Button asChild size="lg" variant="outline"><Link href={HERO.secondary.href}>{HERO.secondary.label}</Link></Button>
                        </div>
                        <p className="mt-4 text-[0.9375rem] text-night/75">{HERO.note}</p>
                    </div>
                </div>
                <div className="mt-12 md:mt-14"><ProductPreview /></div>
            </Container>
        </section>
    )
}
