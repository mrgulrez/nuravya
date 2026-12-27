"use client"

import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { VOICES } from "../content"
import type { useVoicePreview } from "./use-voice-preview"

export function VoicePicker({ voice: preview }: { voice: ReturnType<typeof useVoicePreview> }) {
    const { playingId, failed, toggle } = preview

    return (
        <div>
            <p id="voices-label" className="mb-4 text-2xl font-semibold">Tap a voice to hear it on the call</p>
            <div role="group" aria-labelledby="voices-label" className="flex flex-wrap gap-2.5">
                {VOICES.map((voice) => {
                    const isPlaying = playingId === voice.id
                    const Icon = isPlaying ? Pause : Play
                    return (
                        <button
                            key={voice.id}
                            type="button"
                            onClick={() => void toggle(voice)}
                            aria-label={`${isPlaying ? "Pause" : "Play"} the ${voice.label} voice`}
                            className={cn(
                                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors",
                                isPlaying ? "border-night bg-night text-white" : "border-transparent bg-white text-night hover:border-night/40",
                            )}
                        >
                            <Icon size={14} fill="currentColor" aria-hidden="true" />
                            {voice.label}
                        </button>
                    )
                })}
            </div>
            <p role="status" className="mt-2 min-h-6 text-sm">
                {failed ? "That sample didn't play. Check your connection and try it again." : ""}
            </p>
        </div>
    )
}
