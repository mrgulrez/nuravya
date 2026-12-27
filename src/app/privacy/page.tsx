import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage, type LegalSection } from "@/components/site/legal-page"

export const metadata: Metadata = {
    title: "Privacy Policy | Nuravya AI",
    description: "What Nuravya collects, why it needs it, which companies are involved, and how to delete it.",
}

/** Companies that handle personal data for us. Update this whenever the product starts or stops using one. */
const COMPANIES = [
    { name: "OpenAI and OpenRouter", job: "Write replies and work out what a message is about. They receive your messages and the memories relevant to them. OpenRouter passes requests on to the companies that run the AI models." },
    { name: "Deepgram", job: "Turns your speech into text." },
    { name: "Cartesia", job: "Speaks the replies. If you make a voice from a recording, it receives that recording and keeps the voice." },
    { name: "LiveKit", job: "Carries the audio during a live call." },
    { name: "Pinecone", job: "Helps find related moments from past chats. It holds encrypted text and a numerical fingerprint of each message." },
    { name: "Google Firebase", job: "Signs you in and delivers notifications to your phone." },
    { name: "Razorpay", job: "Takes payments. We never see or store your full card number." },
    { name: "Render and Vercel", job: "Run our servers and website." },
    { name: "GoDaddy", job: "Delivers our email." },
]

const SECTIONS: LegalSection[] = [
    {
        id: "about", title: "About this policy",
        body: <p>This policy covers the Nuravya website, the mobile app and the services connected to them. &ldquo;We&rdquo; means Nuravya AI.</p>,
    },
    {
        id: "collect", title: "What we collect",
        body: (
            <ul>
                <li><strong>Your account.</strong> Your name, email address, profile picture and an account ID, from the sign-in service you use.</li>
                <li><strong>Your conversations.</strong> The messages you send and the replies, including a written transcript of voice calls. We don&apos;t keep recordings of calls.</li>
                <li><strong>What it remembers.</strong> Facts, goals, reminders and journal entries made from your conversations or added by you.</li>
                <li><strong>Guesses about your mood.</strong> Software labels messages with a likely emotion. These labels are not medical information and can be wrong.</li>
                <li><strong>Voices you make.</strong> A recording you choose to upload is sent to our voice provider to create the voice. We keep the voice&apos;s name and ID, not the recording.</li>
                <li><strong>Use and payments.</strong> How many messages and call minutes you&apos;ve used, your plan, and payment reference numbers.</li>
                <li><strong>Notifications.</strong> A token for your phone, if you allow notifications.</li>
                <li><strong>Messages to us.</strong> What you write in the contact form, or your email address if you ask for news about the wearable.</li>
            </ul>
        ),
    },
    {
        id: "use", title: "How we use it",
        body: (
            <>
                <ul>
                    <li>To reply to you, remember what matters and send the reminders you ask for.</li>
                    <li>To run your account, take payments and apply your plan&apos;s limits.</li>
                    <li>To fix faults, prevent misuse and improve the product.</li>
                    <li>To tell you about changes to the service or to these policies.</li>
                </ul>
                <p>We do not claim a blanket right to train public AI models on private conversations.</p>
            </>
        ),
    },
    {
        id: "share", title: "Who else is involved",
        body: (
            <>
                <p><strong>We do not sell your personal information.</strong> These companies process it for us so that Nuravya can work, each under its own terms:</p>
                <dl>{COMPANIES.map((company) => <div key={company.name}><dt>{company.name}</dt><dd>{company.job}</dd></div>)}</dl>
                <p>We may also share information with your consent, to comply with the law, to protect someone&apos;s rights, or to fulfil business obligations. Some of these companies may process data outside your country.</p>
            </>
        ),
    },
    {
        id: "security", title: "How we protect it",
        body: <p>Messages and call transcripts are encrypted before they are stored. Journal entries, goals and saved facts don&apos;t have that extra layer yet. No system is completely secure, and we can&apos;t promise that ours is. The <Link href="/security">security page</Link> explains who can read what.</p>,
    },
    {
        id: "keep", title: "How long we keep it",
        body: (
            <>
                <p>We keep your information while you have an account, unless you delete it sooner. You can delete a fact, a conversation, everything Nuravya has learned, or your whole account.</p>
                <p>Deleting your account removes your data from our database and our memory search, deletes any voice you made and stops your plan from renewing. Payment companies may have to keep their own records.</p>
            </>
        ),
    },
    {
        id: "rights", title: "Your rights",
        body: (
            <>
                <p>Depending on where you live, you may have the right to:</p>
                <ul>
                    <li>see your personal information and get a copy of it</li>
                    <li>correct it or have it deleted</li>
                    <li>limit how we use it</li>
                    <li>move it to another service</li>
                </ul>
                <p>You can do much of this in Memory and Settings. For anything else, write to us. You can turn check-in messages on or off in Settings.</p>
            </>
        ),
    },
    {
        id: "children", title: "Children",
        body: <p>We don&apos;t knowingly collect information from children under 13 or market to them. By using Nuravya, you confirm that you are at least 13, or that you are a parent or guardian who agrees to a child using it.</p>,
    },
    {
        id: "changes", title: "Changes to this policy",
        body: <p>When this policy changes, we&apos;ll update the date at the top. The new version applies from when it is published.</p>,
    },
    {
        id: "contact", title: "Contact us",
        body: <p>Write to <a href="mailto:privacy@nuravya.com">privacy@nuravya.com</a>.</p>,
    },
]

export default function PrivacyPage() {
    return (
        <LegalPage
            title="Your privacy, plainly."
            updated="27 December 2026"
            summary={[
                "We keep your messages so Nuravya can remember them. They're encrypted before they're stored.",
                "Other companies help write and speak the replies. Every one that handles your data is named below.",
                "We don't sell your information.",
                "You can delete any of it, or all of it, at any time.",
            ]}
            sections={SECTIONS}
        />
    )
}
