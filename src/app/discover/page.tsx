import type { Metadata } from "next"
import { CompanionGallery } from "@/components/discover/companion-gallery"
import { PublicPage } from "@/components/site/public-page"

export const metadata: Metadata = {
    title: "Discover companions | Nuravya AI",
    description: "AI companions with their own personality and voice. Say one thing, see how all eight answer, and hear their voices.",
    alternates: { canonical: "/discover" },
}

export default function DiscoverPage() {
    return (
        <PublicPage
            hero={<CompanionGallery />}
            invitation="None of these? Make your own."
            invitationAction={{ label: "Create a companion", href: "/#studio" }}
        />
    )
}
