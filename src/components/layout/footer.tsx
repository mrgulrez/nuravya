import Image from "next/image"
import Link from "next/link"
import { Instagram, Linkedin, Twitter } from "lucide-react"
import { BRAND } from "@/lib/site.config"
import { cn } from "@/lib/utils"

const LINKS = {
    Product: [
        { label: "Discover", href: "/discover" },
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Roadmap", href: "/roadmap" },
    ],
    Company: [
        { label: "About", href: "/about" },
        { label: "How it works", href: "/science" },
        { label: "Contact", href: "/contact" },
    ],
    Trust: [
        { label: "Security", href: "/security" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
    ],
}

const SOCIAL = [
    { icon: Twitter, href: BRAND.social.twitter, label: "Twitter" },
    { icon: Linkedin, href: BRAND.social.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: BRAND.social.instagram, label: "Instagram" },
]

export function Footer({ className }: { className?: string }) {
    return (
        <footer className={cn("-mb-24 bg-abyss pb-24 text-white/80 md:mb-0 md:pb-0", className)}>
            <div className="container mx-auto px-6 py-16 md:py-20">
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-5">
                    <div className="col-span-2">
                        <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-2xl font-semibold text-white">
                            <Image src="/images/NuravyaLogo.svg" alt="" width={34} height={34} />
                            {BRAND.name}
                        </Link>
                        <p className="mt-4 max-w-[34ch] leading-relaxed">An AI companion that listens, remembers, and picks up where you left off.</p>
                        <div className="mt-6 flex gap-2">
                            {SOCIAL.map((item) => (
                                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-night">
                                    <item.icon size={17} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>
                    {Object.entries(LINKS).map(([section, links]) => (
                        <nav key={section} aria-label={section}>
                            <h2 className="mb-3 font-semibold text-white">{section}</h2>
                            <ul>
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
                <p className="mt-14 max-w-[80ch] text-sm leading-relaxed">
                    © 2026 {BRAND.name} AI. Nuravya is an AI, not a therapist or an emergency service. If you&apos;re in danger, contact your local emergency number.
                </p>
            </div>
        </footer>
    )
}
