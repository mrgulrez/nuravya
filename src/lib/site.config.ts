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

export const FEATURES = [
    {
        id: "voice",
        icon: "Mic",
        badge: "Core",
        badgeColor: "amber",
        title: "Voice-first conversation",
        description: "Move naturally between text and voice when a spoken conversation feels easier than typing.",
        stat: { value: "300 min", label: "Core voice time" },
    },
    {
        id: "memory",
        icon: "Brain",
        badge: "Memory",
        badgeColor: "purple",
        title: "Context that carries forward",
        description: "Nuravya can remember useful details from prior conversations so you do not have to restart every time.",
        stat: { value: "Scoped", label: "Per account" },
    },
    {
        id: "personas",
        icon: "Sparkles",
        badge: "Personal",
        badgeColor: "rose",
        title: "Custom companion styles",
        description: "Create a companion tone that fits the job: gentle reflection, focused coaching, or a more playful everyday voice.",
        stat: { value: "5", label: "Pro personas" },
    },
    {
        id: "insights",
        icon: "BarChart3",
        badge: "Reflection",
        badgeColor: "blue",
        title: "Mood and conversation insights",
        description: "Review patterns across check-ins and conversations without turning the product into a clinical dashboard.",
        stat: { value: "Weekly", label: "Useful summaries" },
    },
    {
        id: "always",
        icon: "Clock",
        badge: "Daily",
        badgeColor: "emerald",
        title: "Available when you need a check-in",
        description: "Use Nuravya for quick morning plans, late-night thoughts, or a short reset between tasks.",
        stat: { value: "24/7", label: "Access" },
    },
    {
        id: "private",
        icon: "Lock",
        badge: "Trust",
        badgeColor: "stone",
        title: "Privacy boundaries users can understand",
        description: "Conversation data is scoped to your account, protected in transit, and designed around inspectable memory controls.",
        stat: { value: "Private", label: "By design" },
    },
] as const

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
