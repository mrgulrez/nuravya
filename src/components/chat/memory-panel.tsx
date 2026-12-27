"use client"

import { Trash2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { SidePanel } from "@/components/ui/side-panel"
import { apiDelete, apiGet, apiPost } from "@/lib/api"

type Fact = { id: string; fact_text: string }
type Reminder = { id: string; title: string; remind_at: string }

const when = (date: string) => new Date(date).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })

export function MemoryPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    return (
        <SidePanel open={isOpen} onClose={onClose} title="What Nuravya remembers" description="Add something worth knowing, or remove anything you'd rather it forgot.">
            <Memories onLeave={onClose} />
        </SidePanel>
    )
}

/** Mounted each time the panel opens, so it always shows the latest. */
function Memories({ onLeave }: { onLeave: () => void }) {
    const [facts, setFacts] = useState<Fact[] | null>(null)
    const [reminders, setReminders] = useState<Reminder[]>([])
    const [draft, setDraft] = useState("")
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        let current = true
        Promise.all([apiGet<Fact[]>("/api/memory-facts"), apiGet<Reminder[]>("/api/reminders")])
            .then(([savedFacts, savedReminders]) => { if (current) { setFacts(savedFacts); setReminders(savedReminders) } })
            .catch(() => { if (current) { setFacts([]); setError("Memories didn't load. Close this and try again.") } })
        return () => { current = false }
    }, [])

    const add = async (event: FormEvent) => {
        event.preventDefault()
        if (!draft.trim()) return
        setSaving(true)
        setError("")
        try {
            await apiPost("/api/memory-facts", { fact_text: draft.trim() })
            setDraft("")
            setFacts(await apiGet<Fact[]>("/api/memory-facts"))
        } catch {
            setError("That wasn't saved. Try again.")
        } finally {
            setSaving(false)
        }
    }

    const remove = async (path: string, done: () => void) => {
        setError("")
        try {
            await apiDelete(path)
            done()
        } catch {
            setError("That wasn't removed. Try again.")
        }
    }

    const row = "flex items-center justify-between gap-3 border-b border-night/10 py-1.5 pl-6 pr-3"
    const bin = "grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-red-100 hover:text-red-700"

    return (
        <>
            <form onSubmit={add} className="shrink-0 px-6 pb-5">
                <label htmlFor="new-memory" className="font-semibold">Something to remember</label>
                <div className="mt-2 flex gap-2">
                    <input id="new-memory" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="My sister is Riya" className="h-12 min-w-0 flex-1 rounded-xl border border-stone-300 px-4 text-base placeholder:text-stone-500 focus:border-hour focus:outline-none focus:ring-2 focus:ring-hour/25" />
                    <Button type="submit" disabled={saving || !draft.trim()} className="px-5">{saving ? "Saving" : "Save"}</Button>
                </div>
                {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}
            </form>
            <div className="min-h-0 flex-1 overflow-y-auto border-t border-night/10">
                {facts === null && <p className="px-6 py-5 text-stone-600">Loading memories.</p>}
                {facts?.length === 0 && !error && <p className="px-6 py-5 leading-relaxed text-stone-600">Nothing yet. As you talk, the things that matter will show up here.</p>}
                <ul>
                    {facts?.map((fact) => (
                        <li key={fact.id} className={row}>
                            <span className="min-w-0 py-2 leading-snug [overflow-wrap:anywhere]">{fact.fact_text}</span>
                            <button type="button" aria-label={`Forget: ${fact.fact_text}`} title="Forget" onClick={() => void remove(`/api/memory-facts/${fact.id}`, () => setFacts((all) => all?.filter((item) => item.id !== fact.id) ?? null))} className={bin}><Trash2 size={17} aria-hidden="true" /></button>
                        </li>
                    ))}
                </ul>
                {reminders.length > 0 && (
                    <section aria-labelledby="reminders-title">
                        <h3 id="reminders-title" className="px-6 pb-2 pt-7 font-semibold">Reminders</h3>
                        <ul>
                            {reminders.map((reminder) => (
                                <li key={reminder.id} className={row}>
                                    <span className="min-w-0 py-2 leading-snug"><span className="block [overflow-wrap:anywhere]">{reminder.title}</span><span className="block text-[0.9375rem] text-stone-600">{when(reminder.remind_at)}</span></span>
                                    <button type="button" aria-label={`Remove reminder: ${reminder.title}`} title="Remove" onClick={() => void remove(`/api/reminders/${reminder.id}`, () => setReminders((all) => all.filter((item) => item.id !== reminder.id)))} className={bin}><Trash2 size={17} aria-hidden="true" /></button>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
            <p className="shrink-0 border-t border-night/10 px-6 py-4 text-[0.9375rem] text-stone-600">To see or delete whole conversations, open <Link href="/memory" onClick={onLeave} className="font-semibold text-night underline underline-offset-4">Memory</Link>.</p>
        </>
    )
}
