import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CompanionProfile } from "@/components/discover/companion-profile"
import { Footer } from "@/components/layout/footer"
import { COMPANIONS, findCompanion } from "@/lib/companions"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false
export const generateStaticParams = () => COMPANIONS.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const companion = findCompanion((await params).id)
    return companion ? { title: `${companion.name} | Nuravya AI`, description: companion.about, alternates: { canonical: `/discover/${companion.id}` } } : {}
}

export default async function CompanionPage({ params }: Props) {
    const companion = findCompanion((await params).id)
    if (!companion) notFound()
    return (
        <>
            <CompanionProfile companion={companion} />
            <Footer />
        </>
    )
}
