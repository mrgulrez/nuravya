"use client"

import { Pause, Play } from "lucide-react"
import Link from "next/link"
import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { saveCharacterDraft } from "@/lib/character-draft"
import { cn } from "@/lib/utils"
import { STUDIO, VOICES, type Temperament } from "../content"
import { CallPhone } from "../phone/call-phone"
import { useVoicePreview } from "./use-voice-preview"

const temperaments: readonly Temperament[] = STUDIO.temperaments
const chip = "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors"
const chipOn = "border-white bg-white text-night"
const chipOff = "border-white/35 text-white hover:bg-white/15"

export function CharacterStudio() {
    const nameId = useId()
    const [name, setName] = useState<string>(STUDIO.defaultName)
    const [temperament, setTemperament] = useState(temperaments[0])
    const [voiceId, setVoiceId] = useState(VOICES[0].id)
    const { playingId, failed, toggle, readLevel } = useVoicePreview()

    return (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col gap-8">
                <div>
                    <label htmlFor={nameId} className="mb-2.5 block font-semibold">{STUDIO.nameLabel}</label>
                    <Input
                        id={nameId}
                        value={name}
                        maxLength={18}
                        autoComplete="off"
                        onChange={(event) => setName(event.target.value)}
                        className="h-14 max-w-sm rounded-2xl px-5 text-xl font-semibold text-night"
                    />
                </div>

                <fieldset>
                    <legend className="mb-2.5 font-semibold">{STUDIO.temperamentLabel}</legend>
                    <div className="flex flex-wrap gap-2.5">
                        {temperaments.map((item) => (
                            <button key={item.id} type="button" aria-pressed={item.id === temperament.id} onClick={() => setTemperament(item)} className={cn(chip, item.id === temperament.id ? chipOn : chipOff)}>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="mb-2.5 font-semibold">{STUDIO.voiceLabel}</legend>
                    <div className="flex flex-wrap gap-2.5">
                        {VOICES.map((voice) => {
                            const Icon = playingId === voice.id ? Pause : Play
                            return (
                                <button
                                    key={voice.id}
                                    type="button"
                                    aria-pressed={voice.id === voiceId}
                                    onClick={() => { setVoiceId(voice.id); void toggle(voice) }}
                                    className={cn(chip, voice.id === voiceId ? chipOn : chipOff)}
                                >
                                    <Icon size={14} fill="currentColor" aria-hidden="true" />
                                    {voice.label}
                                </button>
                            )
                        })}
                    </div>
                    <p role="status" className={cn("text-sm", failed && "mt-3")}>{failed ? "That sample didn't play. Check your connection and try it again." : ""}</p>
                    <p className="mt-4 max-w-[48ch] leading-relaxed text-white/85">{STUDIO.cloneNote}</p>
                </fieldset>

                <div>
                    <Button asChild size="lg" variant="white" className="rounded-full text-night">
                        <Link
                            href={STUDIO.action.href}
                            onClick={() => saveCharacterDraft({ name, temperament: temperament.id, previewSrc: VOICES.find((voice) => voice.id === voiceId)?.src ?? "" })}
                        >
                            {STUDIO.action.label}
                        </Link>
                    </Button>
                    <p className="mt-3 text-[0.9375rem] text-white/85">{STUDIO.actionNote}</p>
                </div>
            </div>

            <div className="relative -order-1 lg:order-none">
                <div className="flex justify-center">
                    <CallPhone custom name={name.trim() || "New character"} speaking={playingId !== null} getVoice={readLevel} />
                </div>
                <p aria-live="polite" className="landing-display mx-auto mt-10 min-h-[2.8em] max-w-[22ch] text-center text-2xl leading-snug md:text-3xl">
                    Hi, I&apos;m {name.trim() || STUDIO.unnamed}. {temperament.greeting}
                </p>
            </div>
        </div>
    )
}
