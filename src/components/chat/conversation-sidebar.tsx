"use client"

import { BookOpen, Brain, Home, PanelLeftClose, Plus, Settings, Sparkles, Target } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { apiGet } from "@/lib/api"
import { cn } from "@/lib/utils"
import type { ChatMessage } from "./chat-core"

type Conversation = { id: string; preview?: string | null; session_id: string; started_at: string | null; message_count: number; mode: string }
type SavedMessage = { id: string; role: string; content: string; created_at: string | null }

type ConversationSidebarProps = {
    currentSession: string
    busy: boolean
    onOpen: (session: string, history: ChatMessage[]) => void
    onNew: () => void
}

const PLACES = [
    { href: "/", label: "Home", icon: Home },
    { href: "/discover", label: "Discover", icon: Sparkles },
    { href: "/journal", label: "Journal", icon: BookOpen },
    { href: "/goals", label: "Goals", icon: Target },
    { href: "/memory", label: "Memory", icon: Brain },
    { href: "/settings", label: "Settings", icon: Settings },
]

const time = (date: string | null) => (date ? new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "")

function dayOf(date: string | null) {
    if (!date) return "Earlier"
    const day = new Date(date), today = new Date()
    const days = Math.round((new Date(today.toDateString()).getTime() - new Date(day.toDateString()).getTime()) / 864e5)
    if (days <= 0) return "Today"
    if (days === 1) return "Yesterday"
    return day.toLocaleDateString("en-IN", { day: "numeric", month: "long" })
}

/** Past conversations. Opening one continues it: the server reloads its history. */
export function ConversationList({ currentSession, busy, onOpen, onNew }: ConversationSidebarProps) {
    const [conversations, setConversations] = useState<Conversation[]>([])
    const [error, setError] = useState("")

    // Replies are saved just after they finish, so wait a moment before refreshing.
    useEffect(() => {
        if (busy) return
        let current = true
        const timer = setTimeout(() => {
            apiGet<Conversation[]>("/api/memory/conversations?limit=30")
                .then((list) => { if (current) { setConversations(list); setError("") } })
                .catch(() => { if (current) setError("Your conversations didn't load. Refresh to try again.") })
        }, conversations.length ? 1500 : 0)
        return () => { current = false; clearTimeout(timer) }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- refresh when a reply ends, not when the list changes
    }, [busy])

    const open = async (conversation: Conversation) => {
        setError("")
        try {
            const saved = await apiGet<SavedMessage[]>(`/api/memory/conversations/${conversation.id}/messages`)
            onOpen(conversation.session_id, saved.map((message) => ({
                id: message.id, sender: message.role === "user" ? "user" : "api", text: message.content, at: message.created_at,
            })))
        } catch {
            setError("That conversation didn't open. Try again.")
        }
    }

    return (
        <>
            <div className="px-3">
                <button type="button" onClick={onNew} disabled={busy} className="flex min-h-11 w-full items-center gap-2.5 rounded-full bg-night px-5 font-semibold text-white transition-colors hover:bg-hour disabled:opacity-60">
                    <Plus size={18} aria-hidden="true" />New conversation
                </button>
            </div>
            <div className="mt-5 flex-1 overflow-y-auto px-3">
                {error && <p role="alert" className="px-3 py-2 text-sm text-red-700">{error}</p>}
                {!error && conversations.length === 0 && <p className="px-3 text-sm leading-relaxed text-night/70">Your conversations will be kept here, so you can come back to them.</p>}
                <ul>
                    {conversations.map((conversation, index) => {
                        const day = dayOf(conversation.started_at)
                        const isNewDay = index === 0 || dayOf(conversations[index - 1].started_at) !== day
                        const isCurrent = conversation.session_id === currentSession
                        return (
                            <li key={conversation.id}>
                                {isNewDay && <p className="px-3 pb-1 pt-4 text-sm font-semibold">{day}</p>}
                                <button
                                    type="button"
                                    disabled={busy}
                                    aria-current={isCurrent || undefined}
                                    onClick={() => void open(conversation)}
                                    className={cn("flex min-h-14 w-full items-center rounded-xl px-3 py-2 text-left text-[0.9375rem] transition-colors", isCurrent ? "bg-[#DCE6F8]" : "hover:bg-day")}
                                >
                                    <span className="min-w-0">
                                        <span className="block truncate">{conversation.preview || (conversation.mode === "voice" ? "Voice call" : "New chat")}</span>
                                        <span className="block text-sm text-night/70">{conversation.mode === "voice" ? "Call" : "Chat"} at {time(conversation.started_at)}</span>
                                    </span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
            <nav aria-label="Your space" className="grid shrink-0 grid-cols-2 border-t border-night/10 p-3">
                {PLACES.map((place) => (
                    <Link key={place.href} href={place.href} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[0.9375rem] font-medium hover:bg-day">
                        <place.icon size={17} aria-hidden="true" className="text-hour" />{place.label}
                    </Link>
                ))}
            </nav>
        </>
    )
}

/** The list as a fixed column on wide screens. */
export function ConversationSidebar({ onClose, ...list }: ConversationSidebarProps & { onClose: () => void }) {
    return (
        <aside aria-label="Conversations" className="fixed inset-y-0 left-0 z-[100] hidden w-72 flex-col border-r border-night/10 bg-white text-night lg:flex">
            <div className="flex h-16 shrink-0 items-center justify-between pl-5 pr-3">
                <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold"><Image src="/images/NuravyaLogo.svg" alt="" width={24} height={24} />Nuravya</Link>
                <button type="button" onClick={onClose} aria-label="Hide conversations" className="grid size-11 place-items-center rounded-full text-night/70 hover:bg-day"><PanelLeftClose size={19} aria-hidden="true" /></button>
            </div>
            <ConversationList {...list} />
        </aside>
    )
}
