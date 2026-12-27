import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HERO } from "../content"
import { HeroVideo } from "../interactive/hero-video"
import { ProductPreview } from "../interactive/product-preview"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Hero() {
    return (
        <>
            <section className="relative isolate flex min-h-[max(100svh,44rem)] items-end overflow-hidden bg-abyss pb-24 pt-24 text-white md:pb-20 lg:min-h-[max(100svh,40rem)] lg:items-center lg:pt-28">
                <HeroVideo />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-[36%] -z-10 h-[36%] bg-gradient-to-t from-abyss via-abyss/70 to-transparent lg:inset-y-0 lg:right-auto lg:h-full lg:w-4/5 lg:bg-gradient-to-r lg:via-abyss/75 lg:via-45%" />
                {/* The site header is hidden on phones, so the brand needs a place here. */}
                <p className="absolute left-6 top-6 flex h-11 items-center gap-2.5 text-xl font-semibold md:hidden">
                    <Image src="/images/NuravyaLogo.svg" alt="" width={28} height={28} priority />
                    Nuravya
                </p>
                <Container className="w-full">
                    <Heading as="h1" className="whitespace-pre-line text-[clamp(1.95rem,8.8vw,4rem)] leading-[1.06] lg:max-w-[11em] lg:text-[clamp(2.9rem,4.9vw,5.25rem)] lg:leading-[1.04]">{HERO.title}</Heading>
                    <p className="mt-5 max-w-[40ch] leading-relaxed md:mt-7 md:text-xl">{HERO.description}</p>
                    <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                        <Button asChild size="lg" className="bg-white bg-none text-night hover:bg-peach focus-visible:ring-white"><Link href={HERO.primary.href}>{HERO.primary.label}</Link></Button>
                        {/* On phones, Discover is already in the bottom menu. */}
                        <Button asChild size="lg" variant="outline" className="hidden border-white/50 bg-transparent bg-none text-white shadow-none hover:border-white hover:bg-white/10 hover:text-white focus-visible:ring-white md:inline-flex"><Link href={HERO.secondary.href}>{HERO.secondary.label}</Link></Button>
                    </div>
                    <p className="mt-4 max-w-[44ch] text-[0.9375rem] text-white/85">{HERO.note}</p>
                </Container>
            </section>
            <section aria-label="Nuravya on your phone" className="bg-white py-20 text-night md:py-28">
                <Container><ProductPreview /></Container>
            </section>
        </>
    )
}
