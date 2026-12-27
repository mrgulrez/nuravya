import Link from "next/link"
import { Heading } from "@/components/landing/ui/heading"
import { Block, PublicPage } from "@/components/site/public-page"

const PRACTICES = [
    { title: "Conversations are encrypted before they're stored", text: "Each account's messages, including call transcripts, are encrypted with AES-256 before they reach the database." },
    { title: "Your history belongs to your account", text: "Every request for a memory, character or conversation is checked against the account that's signed in." },
    { title: "Calls are saved as text, not audio", text: "We don't store recordings of your calls. We keep an encrypted transcript so your companion can remember the conversation." },
    { title: "We don't sell your conversations", text: "Nuravya is paid for by subscriptions." },
]

const LIMITS = [
    "To answer you, message text and call audio go to the AI and speech services we use. They process it under their own terms.",
    "This is not end-to-end encryption. Our servers have to read a message to reply to it.",
    "Journal entries and saved facts are kept in your account but don't have the extra encryption messages do yet.",
    "We have no independent security certification. When we earn one, we'll say so here.",
]

export default function SecurityPage() {
    return (
        <PublicPage
            title="You're telling it personal things. Here's what happens to them."
            description="What we protect, what we can't promise yet, and how to erase all of it."
        >
            <Block>
                <Heading className="max-w-[16ch]">How we look after it.</Heading>
                <dl className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
                    {PRACTICES.map((item) => (
                        <div key={item.title}>
                            <dt className="max-w-[26ch] text-2xl font-semibold leading-snug">{item.title}</dt>
                            <dd className="mt-3 max-w-[48ch] text-lg leading-relaxed text-night/80">{item.text}</dd>
                        </div>
                    ))}
                </dl>
            </Block>

            <Block className="bg-[#DCE6F8]">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
                    <Heading className="max-w-[14ch]">What you should know first.</Heading>
                    <ul className="space-y-6 text-lg leading-relaxed text-night/85 md:text-xl">
                        {LIMITS.map((limit) => <li key={limit}>{limit}</li>)}
                    </ul>
                </div>
            </Block>

            <Block>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
                    <Heading className="max-w-[14ch]">How to make it forget.</Heading>
                    <div className="space-y-6 text-lg leading-relaxed text-night/85 md:text-xl">
                        <p><strong>One thing.</strong> Open the memory panel in chat and delete the fact.</p>
                        <p><strong>One conversation.</strong> Open Memory and delete it from the list.</p>
                        <p><strong>Everything it learned.</strong> Choose Delete everything in Memory. Your goals and reminders stay until you remove them.</p>
                        <p><strong>Your account.</strong> Delete it in Settings, under Security, and your data goes with it.</p>
                        <p className="flex flex-wrap gap-x-8 pt-2 text-base">
                            <Link href="/privacy" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Read the privacy policy</Link>
                            <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Report a security problem</Link>
                        </p>
                    </div>
                </div>
            </Block>
        </PublicPage>
    )
}
