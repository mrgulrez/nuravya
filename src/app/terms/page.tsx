import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage, type LegalSection } from "@/components/site/legal-page"

export const metadata: Metadata = {
    title: "Terms of Service | Nuravya AI",
    description: "The rules for using Nuravya, how paid plans work, and what you can expect from us.",
}

const SECTIONS: LegalSection[] = [
    {
        id: "agreeing", title: "Agreeing to these terms",
        body: <p>By using the Nuravya AI website, mobile app or related services (&ldquo;the Services&rdquo;), you agree to these terms. If you don&apos;t agree with them, please don&apos;t use the Services.</p>,
    },
    {
        id: "service", title: "What Nuravya is",
        body: <p>Nuravya is an AI companion you can talk to by text and voice, and it remembers what you share. We keep improving it, so features may change without notice.</p>,
    },
    {
        id: "not-professional", title: "It is not professional help",
        body: (
            <>
                <p><strong>Nuravya is an artificial intelligence made for entertainment and companionship only. It is not a human being. It is not a substitute for professional mental health services, therapy, medical advice or crisis support.</strong></p>
                <p>In a mental health emergency, contact your local emergency services or a crisis line immediately. We list some <Link href="/science#helplines">helplines here</Link>.</p>
            </>
        ),
    },
    {
        id: "account", title: "Your account",
        body: (
            <>
                <p>You need an account to use the full service. You&apos;re responsible for keeping your sign-in details safe and for what happens under your account.</p>
                <p>The information you give us must be accurate and complete. We may close an account that uses false information.</p>
            </>
        ),
    },
    {
        id: "rules", title: "What you may not do",
        body: (
            <>
                <p>Don&apos;t use Nuravya for anything unlawful. In particular, don&apos;t:</p>
                <ul>
                    <li>use it to create, promote or spread hate speech, harassment or explicit content</li>
                    <li>try to break, hack or get around its safety protections</li>
                    <li>use it to give other people medical, legal, financial or psychological advice</li>
                    <li>pretend to be someone else, or make a voice from a recording without that person&apos;s permission</li>
                </ul>
            </>
        ),
    },
    {
        id: "paying", title: "Paid plans",
        body: (
            <>
                <p>Paid plans renew for the billing period shown at checkout until you cancel. Prices, limits and any taxes that apply are shown before you buy.</p>
                <p>If you cancel, you keep paid access until the end of the period you&apos;ve paid for.</p>
            </>
        ),
    },
    {
        id: "ownership", title: "Who owns what",
        body: <p>Nuravya&apos;s software, design and content belong to Nuravya AI or its licensors and are protected by law. What you write or say remains yours. You give us the permission we need to run the service with it.</p>,
    },
    {
        id: "liability", title: "Limits on our liability",
        body: <p>In no event shall Nuravya AI Inc., nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Services.</p>,
    },
    {
        id: "changes", title: "Changes to these terms",
        body: <p>We may change or replace these terms at any time. If a change is significant, we will try to give at least 30 days&apos; notice before it takes effect.</p>,
    },
    {
        id: "contact", title: "Contact us",
        body: <p>Write to <a href="mailto:legal@nuravya.com">legal@nuravya.com</a>.</p>,
    },
]

export default function TermsPage() {
    return (
        <LegalPage
            title="The terms, in order."
            updated="27 December 2026"
            summary={[
                "Nuravya is an AI for company and conversation. It isn't a professional or an emergency service.",
                "What you write or say stays yours.",
                "Paid plans renew until you cancel, and you keep access for the time you've paid for.",
                "Don't use it to hurt, deceive or impersonate anyone.",
            ]}
            sections={SECTIONS}
        />
    )
}
