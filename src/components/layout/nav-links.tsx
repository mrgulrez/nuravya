"use client"

import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

type NavLink = { href: string; label: string; icon?: LucideIcon }
type Highlight = { left: number; width: number; visible: boolean; glide: boolean }

/** Header links that share one highlight. It appears under the first link you point at, then glides to the next. */
export function NavLinks({ links, pathname, onDark }: { links: readonly NavLink[]; pathname: string | null; onDark: boolean }) {
    const [highlight, setHighlight] = useState<Highlight>({ left: 0, width: 0, visible: false, glide: false })

    const show = (link: HTMLElement) =>
        setHighlight((last) => ({ left: link.offsetLeft, width: link.offsetWidth, visible: true, glide: last.visible }))
    const hide = () => setHighlight((last) => ({ ...last, visible: false }))

    return (
        <nav aria-label="Primary navigation" className="relative flex items-center" onPointerLeave={hide}>
            <span
                aria-hidden="true"
                data-nav-highlight
                style={{ width: highlight.width, transform: `translateX(${highlight.left}px)` }}
                className={cn(
                    "pointer-events-none absolute inset-y-0 left-0 rounded-full duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    highlight.glide ? "transition-[transform,width,opacity,background-color]" : "transition-opacity",
                    highlight.visible ? "opacity-100" : "opacity-0",
                    onDark ? "bg-white/20" : "bg-[#DCE6F8]",
                )}
            />
            {links.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href
                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        // A tap would leave the highlight stuck, so only a mouse or pen moves it.
                        onPointerEnter={(event) => { if (event.pointerType !== "touch") show(event.currentTarget) }}
                        onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) show(event.currentTarget) }}
                        onBlur={hide}
                        className={cn(
                            "relative flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 lg:px-4",
                            onDark ? "text-white focus-visible:outline-white" : "text-stone-600 hover:text-night focus-visible:outline-hour",
                            isActive && "font-semibold after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:rounded-full after:bg-ember lg:after:inset-x-4",
                            isActive && !onDark && "text-night",
                        )}
                    >
                        {Icon && <Icon aria-hidden="true" size={15} />}
                        {label}
                    </Link>
                )
            })}
        </nav>
    )
}
