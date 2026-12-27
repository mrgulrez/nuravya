import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { PublicPage } from "./public-page"

export type LegalSection = { id: string; title: string; body: React.ReactNode }

type LegalPageProps = { title: string; updated: string; summary: readonly string[]; sections: readonly LegalSection[] }

/** A policy people can find their way around: the main points first, then every section with a contents list. */
export function LegalPage({ title, updated, summary, sections }: LegalPageProps) {
    return (
        <PublicPage
            hero={
                <section className="bg-white pb-16 pt-14 text-night md:pb-24 md:pt-40">
                    <Container className="grid gap-x-24 gap-y-10 lg:grid-cols-[1fr_1.2fr]">
                        <div>
                            <Heading as="h1" className="max-w-[11ch] md:text-[clamp(2.8rem,5.4vw,4.75rem)]">{title}</Heading>
                            <p className="mt-6 text-night/75">Last updated {updated}</p>
                        </div>
                        <div>
                            <h2 className="font-heading text-2xl font-semibold">The short version</h2>
                            <ul className="mt-5 space-y-4 text-lg leading-relaxed text-night/85 md:text-xl">
                                {summary.map((point) => <li key={point}>{point}</li>)}
                            </ul>
                            <p className="mt-6 text-night/75">This is a summary. The full text below is what applies.</p>
                        </div>
                    </Container>
                </section>
            }
        >
            <Container className="grid gap-x-24 gap-y-12 py-16 md:py-24 lg:grid-cols-[1fr_2.2fr]">
                <nav aria-label="On this page">
                    <ol className="flex flex-col lg:sticky lg:top-28">
                        {sections.map((section) => (
                            <li key={section.id}><a href={`#${section.id}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-9">{section.title}</a></li>
                        ))}
                    </ol>
                </nav>
                <div className="reading space-y-14">
                    {sections.map((section) => (
                        <section key={section.id} id={section.id} className="scroll-mt-28">
                            <h2>{section.title}</h2>
                            {section.body}
                        </section>
                    ))}
                </div>
            </Container>
        </PublicPage>
    )
}
