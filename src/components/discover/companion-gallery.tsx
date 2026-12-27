"use client"

import { Pause, Play, Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useVoicePreview } from "@/components/landing/interactive/use-voice-preview"
import { Waveform } from "@/components/landing/ui/waveform"
import { COMPANIONS, MOODS, type Mood } from "@/lib/companions"
import { cn } from "@/lib/utils"

export function CompanionGallery() {
    const [mood, setMood] = useState<Mood | null>(null)
    const [query, setQuery] = useState("")
    const { playingId, failed, toggle } = useVoicePreview()

    const words = query.trim().toLowerCase()
    const shown = COMPANIONS.filter((companion) =>
        (!mood || companion.mood === mood) &&
        [companion.name, companion.about, companion.manner, ...companion.interests].join(" ").toLowerCase().includes(words))

    return (
        <>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div role="group" aria-label="Filter companions" className="flex flex-wrap gap-2">
                    {[null, ...MOODS].map((item) => (
                        <button
                            key={item ?? "all"}
                            type="button"
                            aria-pressed={mood === item}
                            onClick={() => setMood(item)}
                            className={cn("min-h-11 rounded-full px-5 font-semibold transition-colors", mood === item ? "bg-night text-white" : "bg-white hover:bg-[#DCE6F8]")}
                        >
                            {item ?? "Everyone"}
                        </button>
                    ))}
                </div>
                <label className="relative block lg:w-80">
                    <span className="sr-only">Search companions</span>
                    <Search size={18} aria-hidden="true" className="absolute left-5 top-1/2 -translate-y-1/2 text-night/60" />
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try interviews or stories" className="h-12 w-full rounded-full border border-night/15 bg-white pl-12 pr-5" />
                </label>
            </div>

            <p role="status" className={failed ? "mt-5 font-medium text-red-700" : "sr-only"}>
                {failed ? "That voice didn't play. Check your connection and try again." : `${shown.length} companions`}
            </p>

            {shown.length === 0 ? (
                <p className="mt-14 max-w-[44ch] text-lg leading-relaxed">No one matches that. Try a different word, or <Link href="/#studio" className="font-semibold underline underline-offset-4">make your own companion</Link>.</p>
            ) : (
                <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {shown.map((companion) => {
                        const isPlaying = playingId === companion.id
                        const Icon = isPlaying ? Pause : Play
                        return (
                            <li key={companion.id} style={{ background: companion.color }} className="relative flex min-h-[25rem] flex-col rounded-[1.75rem] p-6 focus-within:ring-2 focus-within:ring-night">
                                <div className="flex items-start justify-between">
                                    <Waveform levels={companion.wave} />
                                    <button
                                        type="button"
                                        onClick={() => void toggle({ ...companion.voice, id: companion.id })}
                                        aria-label={`${isPlaying ? "Pause" : "Play"} ${companion.name}'s voice`}
                                        className="relative z-10 grid size-11 place-items-center rounded-full bg-white transition-colors hover:bg-night hover:text-white"
                                    >
                                        <Icon size={16} fill="currentColor" aria-hidden="true" />
                                    </button>
                                </div>
                                <p className="mt-auto text-xl font-medium leading-snug">“{companion.line}”</p>
                                <h2 className="landing-display mt-6 text-4xl">
                                    {/* The link covers the card; the voice button sits above it. */}
                                    <Link href={`/discover/${companion.id}`} className="outline-none after:absolute after:inset-0 after:rounded-[1.75rem]">{companion.name}</Link>
                                </h2>
                                <p className="mt-2 leading-snug">{companion.manner}</p>
                            </li>
                        )
                    })}
                </ul>
            )}
        </>
    )
}
