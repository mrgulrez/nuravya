/**
 * site.config.ts - Single source of truth for Nuravya website content.
 * Keep public claims honest and verifiable for the current early-access product.
 */

export const BRAND = {
    name: "Nuravya",
    tagline: "A private companion that grows with you",
    description: "Nuravya is a voice-first AI companion for reflection, planning, and everyday conversation - with account-scoped memory and clear privacy boundaries.",
    email: {
        hello: "hello@nuravya.com",
        support: "support@nuravya.com",
        admin: "admin@nuravya.com",
    },
    social: {
        twitter: "https://twitter.com/nuravya_ai",
        instagram: "https://instagram.com/nuravya_ai",
        linkedin: "https://linkedin.com/company/nuravya",
    },
    founder: { name: "Gulrez Alam", linkedin: "https://www.linkedin.com/in/mrgulrez" },
    launchPhase: "Early Access" as const,
} as const

export type PlanId = "free" | "core" | "pro"

export type Plan = {
    id: PlanId
    name: string
    shortName: string
    /** In rupees, as charged at checkout. Keep in step with RAZORPAY_PLANS in the API. */
    price: number
    priceLabel: string
    description: string
    /** Limits the API enforces. Keep in step with PLAN_LIMITS. */
    textMessages: number
    voiceMinutes: number
    /** Call time the way people say it. */
    talkTime: string
    /** What this plan adds. Only list what the app really switches on. */
    features: readonly string[]
    highlight: boolean
    cta: { label: string; href: string }
}

export const PLANS: readonly Plan[] = [
    {
        id: "free", name: "Free", shortName: "Free",
        price: 0, priceLabel: "₹0",
        description: "Get to know each other by text.",
        textMessages: 100, voiceMinutes: 0, talkTime: "Text only",
        features: ["2 voices for reading replies aloud"],
        highlight: false,
        cta: { label: "Start a free chat", href: "/chat" },
    },
    {
        id: "core", name: "Nuravya Core", shortName: "Core",
        price: 2400, priceLabel: "₹2,400",
        description: "Call when typing isn't enough.",
        textMessages: 2000, voiceMinutes: 300, talkTime: "5 hours",
        features: ["Mood insights from your conversations", "5 ready-made voices", "Your own voice, made from a short clip"],
        highlight: true,
        cta: { label: "Choose Core", href: "/pricing" },
    },
    {
        id: "pro", name: "Nuravya Pro", shortName: "Pro",
        price: 5900, priceLabel: "₹5,900",
        description: "For talking most days of the week.",
        textMessages: 5000, voiceMinutes: 700, talkTime: "11 hours 40 minutes",
        features: ["Everything in Core", "All 6 ready-made voices"],
        highlight: false,
        cta: { label: "Choose Pro", href: "/pricing" },
    },
]

/** The same on every plan, so the cards only have to show what differs. */
export const EVERY_PLAN = ["Memory you can see and delete", "All eight companions, or your own", "Goals and reminders", "A private journal"] as const

export const findPlan = (id: string | undefined): Plan => PLANS.find((plan) => plan.id === id) ?? PLANS[0]

export const FAQ_ITEMS = [
    {
        q: "Is Nuravya a therapist?",
        a: "No. Nuravya is an AI companion for everyday conversation and reflection. It can't diagnose or treat anything, and nobody monitors your conversations. In an emergency, contact your local emergency services.",
    },
    {
        q: "Who can see what I say?",
        a: "Your conversations are tied to your signed-in account and encrypted before they are stored. Service providers process messages and audio so Nuravya can reply. We don't sell your conversations. The privacy policy explains the details.",
    },
    {
        q: "Can I delete what it remembers?",
        a: "Yes. You can remove a single memory, delete a conversation, or erase everything from your account.",
    },
    {
        q: "What are voice minutes?",
        a: "They count the time you spend on live voice calls. Core includes 300 minutes a month and Pro includes 700. The free plan is text only.",
    },
    {
        q: "Which devices does it work on?",
        a: "You can use Nuravya in a modern browser on your phone or computer.",
    },
    {
        q: "Can I buy the wearable?",
        a: "Not yet. It is in development and there is no release date. Leave your email in the wearable section and we'll tell you when there is news.",
    },
    {
        q: "Can I cancel a paid plan?",
        a: "Yes. Plans are billed monthly with no lock-in.",
    },
] as const
