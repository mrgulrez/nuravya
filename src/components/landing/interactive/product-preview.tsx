"use client"

import { HERO_PREVIEW } from "../content"
import { CallPhone } from "../phone/call-phone"
import { ChatPhone } from "../phone/chat-phone"
import { useVoicePreview } from "./use-voice-preview"
import { VoicePicker } from "./voice-picker"

/** The product as people will hold it: a chat that remembers, and a call that answers. */
export function ProductPreview() {
    const voice = useVoicePreview()

    return (
        <div className="grid items-center gap-x-10 overflow-hidden rounded-[2rem] bg-[#DCE6F8] px-6 pt-10 md:px-12 lg:grid-cols-[1fr_auto] lg:pt-16">
            <div className="flex flex-col gap-10 pb-10 lg:pb-16">
                <div>
                    <h2 className="text-2xl font-semibold">{HERO_PREVIEW.memoryTitle}</h2>
                    <p className="mt-2 max-w-[38ch] text-lg leading-relaxed text-night/80">{HERO_PREVIEW.memory}</p>
                </div>
                <VoicePicker voice={voice} />
            </div>
            <div className="-mb-28 flex justify-center gap-6 lg:-mb-32">
                <ChatPhone time="6:05" day="Thursday" lines={HERO_PREVIEW.lines} className="hidden sm:block" />
                <CallPhone name="Nuravya" speaking={voice.playingId !== null} getVoice={voice.readLevel} className="sm:mt-14" />
            </div>
        </div>
    )
}
