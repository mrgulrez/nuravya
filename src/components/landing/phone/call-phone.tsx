import { Mic, PhoneOff, Volume2 } from "lucide-react"
import Image from "next/image"
import { Phone } from "./phone"
import { VoiceBars } from "./voice-bars"

type CallPhoneProps = { name: string; custom?: boolean; speaking: boolean; getVoice: () => number; time?: string; length?: string; className?: string }

/** The app's call screen. Keep in step with components/chat/call-interface.tsx. */
export function CallPhone({ name, custom = false, speaking, getVoice, time = "9:41", length = "04:12", className }: CallPhoneProps) {
    return (
        <Phone time={time} dark className={className}>
            <div className="flex flex-1 flex-col items-center px-6 pb-9 pt-8 text-center">
                <span className="mt-4 grid size-16 place-items-center rounded-2xl bg-white/10 text-2xl font-semibold">
                    {custom ? name.charAt(0).toUpperCase() : <Image src="/images/NuravyaLogo.svg" alt="" width={36} height={36} />}
                </span>
                <span className="mt-3 max-w-full truncate text-2xl font-semibold">{name}</span>
                <span className="mt-1.5 text-sm">{speaking ? "Speaking" : "Listening"}</span>
                <span className="mt-0.5 text-sm tabular-nums text-white/75">{length}</span>
                <div className="my-auto"><VoiceBars getVoice={getVoice} /></div>
                <div aria-hidden="true" className="flex items-center gap-5">
                    <span className="grid size-11 place-items-center rounded-full bg-white/15"><Volume2 size={18} /></span>
                    <span className="grid size-14 place-items-center rounded-full bg-red-600"><PhoneOff size={22} /></span>
                    <span className="grid size-11 place-items-center rounded-full bg-white text-night"><Mic size={18} /></span>
                </div>
            </div>
        </Phone>
    )
}
