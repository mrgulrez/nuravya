"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, Home, Sparkles, MessageSquare, Tag, Target, User, Shield } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/components/auth/auth-provider"

const VISITOR_ITEMS = [
    { href: "/", label: "Home", icon: Home },
    { href: "/discover", label: "Discover", icon: Sparkles },
    { href: "/chat", label: "Chat", icon: MessageSquare },
    { href: "/pricing", label: "Pricing", icon: Tag },
]

const MEMBER_ITEMS = [
    { href: "/", label: "Home", icon: Home },
    { href: "/chat", label: "Chat", icon: MessageSquare },
    { href: "/journal", label: "Journal", icon: BookOpen },
    { href: "/goals", label: "Goals", icon: Target },
]

type NavButtonProps = { href?: string; label: string; icon: LucideIcon; onClick?: () => void; isActive?: boolean }

function NavButton({ href, label, icon: Icon, onClick, isActive }: NavButtonProps) {
    const content = (
        <div className="flex-1 flex flex-col items-center py-2 gap-1 group">
            <div className={cn("flex items-center justify-center w-12 h-8 rounded-xl transition-all duration-300", isActive ? "bg-night" : "bg-transparent group-active:bg-stone-100")}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.7} className={cn("transition-all duration-300", isActive ? "text-white" : "text-stone-500")} />
            </div>
            <span className={cn("text-xs leading-none font-medium transition-all duration-300", isActive ? "text-night font-semibold" : "text-stone-500")}>{label}</span>
        </div>
    )
    if (onClick) return <button onClick={onClick} className="flex-1">{content}</button>
    return <Link href={href ?? "/"} className="flex-1">{content}</Link>
}

export function BottomNav() {
    const pathname = usePathname()
    const { user, loginWithGoogle, nuravyaUser } = useAuth()

    if (pathname?.startsWith('/chat')) {
        return null;
    }

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
            <div className="mx-0 mb-0 rounded-t-2xl overflow-hidden"
                style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    boxShadow: "0 -12px 32px -20px rgba(15,29,71,0.35)",
                    border: "1px solid rgba(15,29,71,0.1)",
                }}
            >
                <div className="flex items-center justify-around px-1 py-1">
                    {(user ? MEMBER_ITEMS : VISITOR_ITEMS).map((item) => (
                        <NavButton
                            key={item.href}
                            href={item.href}
                            label={item.label}
                            icon={item.icon}
                            isActive={pathname === item.href}
                        />
                    ))}

                    {nuravyaUser?.is_admin && (
                        <NavButton
                            key="/admin"
                            href="/admin"
                            label="Admin"
                            icon={Shield}
                            isActive={pathname?.startsWith("/admin")}
                        />
                    )}

                    <NavButton
                        label={user ? (user.displayName?.split(' ')[0] || "Profile") : "Log in"}
                        icon={User}
                        onClick={user ? undefined : loginWithGoogle}
                        href={user ? "/profile" : undefined}
                        isActive={pathname === "/profile"}
                    />
                </div>
            </div>
        </div>
    )
}
