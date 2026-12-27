import Image from "next/image"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { cn } from "@/lib/utils"

type FullPhotoProps = {
    src: string
    alt: string
    title: string
    text: string
    /**
     * Set when the photo shows a product, so the words never cover it: they sit
     * above it on phones and to its left on wide screens.
     */
    product?: boolean
    /** What must stay in view when a narrow screen crops the sides, as an object-position class. */
    focus?: string
    className?: string
    children?: React.ReactNode
}

/** A photo that fills the screen, with its words on a shaded edge. */
export function FullPhoto({ src, alt, title, text, product = false, focus = "object-center", className, children }: FullPhotoProps) {
    return (
        <section className={cn("relative isolate flex min-h-svh overflow-hidden bg-abyss text-white", product ? "items-start pb-28 pt-12 md:pt-32 lg:items-center lg:py-28" : "items-end pb-28 pt-28 md:pb-20", className)}>
            {/* Wider than the screen from the left edge, which moves the product to the right. */}
            <div className={cn("absolute inset-y-0 left-0 -z-20 w-full", product && "lg:w-[130%]")}>
                <Image src={src} alt={alt} fill sizes={product ? "(min-width: 1024px) 130vw, 100vw" : "100vw"} className={cn("object-cover", focus)} />
            </div>
            <div
                aria-hidden="true"
                className={cn(
                    "absolute -z-10 from-abyss to-transparent",
                    product
                        ? "inset-x-0 top-0 h-3/5 bg-gradient-to-b via-abyss/75 via-50% lg:inset-y-0 lg:right-auto lg:h-full lg:w-3/5 lg:bg-gradient-to-r lg:via-abyss/90"
                        : "inset-x-0 bottom-0 h-3/4 bg-gradient-to-t via-abyss/70 via-40%",
                )}
            />
            <Container className="w-full">
                <Heading className={product ? "max-w-[16ch] lg:max-w-[10ch]" : "max-w-[16ch]"}>{title}</Heading>
                <p className={cn("mt-5 text-lg leading-relaxed md:text-xl", product ? "max-w-[46ch] lg:max-w-[30ch]" : "max-w-[46ch]")}>{text}</p>
                {children}
            </Container>
        </section>
    )
}
