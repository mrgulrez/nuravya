import Link from "next/link"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { PageIntro } from "./page-intro"
import "./site.css"

type PublicPageProps = {
    title?: string
    description?: string
    heroActions?: React.ReactNode
    /** Replaces the standard opening for a page that needs its own. */
    hero?: React.ReactNode
    /** The closing invitation. Leave out where it would interrupt, such as legal pages. */
    invitation?: string
    invitationAction?: { label: string; href: string }
    children?: React.ReactNode
}

export function PublicPage({ title = "", description = "", heroActions, hero, invitation, invitationAction = { label: "Start a free chat", href: "/chat" }, children }: PublicPageProps) {
    return (
        <>
            <main className="bg-day text-night">
                {hero ?? <PageIntro title={title} description={description}>{heroActions}</PageIntro>}
                {children}
                {invitation && (
                    <section className="bg-glow py-20 text-night md:py-28">
                        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                            <Heading className="max-w-[18ch] md:text-[clamp(2rem,3.6vw,3rem)]">{invitation}</Heading>
                            <Button asChild size="lg" className="rounded-full">
                                <Link href={invitationAction.href}>{invitationAction.label}</Link>
                            </Button>
                        </Container>
                    </section>
                )}
            </main>
            <Footer />
        </>
    )
}

export function Block({ className = "", children }: { className?: string; children: React.ReactNode }) {
    return <section className={`py-20 md:py-28 ${className}`}><Container>{children}</Container></section>
}
