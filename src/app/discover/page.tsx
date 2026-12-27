import type { Metadata } from "next"
import { CompanionGallery } from "@/components/discover/companion-gallery"
import { Block, PublicPage } from "@/components/site/public-page"

export const metadata: Metadata = {
    title: "Discover companions | Nuravya AI",
    description: "AI companions with their own personality and voice. Listen to them, see how they talk, and add one to your chats.",
    alternates: { canonical: "/discover" },
}

export default function DiscoverPage() {
    return (
        <PublicPage
            title="Who do you feel like talking to?"
            description="Eight AI companions, each with their own way of listening. Hear a voice, read how they talk, then make one yours."
            invitation="None of these? Make your own."
            invitationAction={{ label: "Create a companion", href: "/#studio" }}
        >
            <Block><CompanionGallery /></Block>
        </PublicPage>
    )
}
