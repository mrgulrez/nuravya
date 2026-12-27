import { ArrowLeft, Mic, Phone as PhoneIcon, Send } from "lucide-react"
import Image from "next/image"
import type { Line } from "../content"
import { Conversation } from "../ui/conversation"
import { Phone } from "./phone"

/** The app's chat screen. */
export function ChatPhone({ time, day, lines, className }: { time: string; day?: string; lines: readonly Line[]; className?: string }) {
    return (
        <Phone time={time} className={className}>
            <div aria-hidden="true" className="flex shrink-0 items-center justify-between border-b border-night/10 px-5 pb-3 pt-1">
                <ArrowLeft size={18} />
                <span className="flex items-center gap-2 font-semibold"><Image src="/images/NuravyaLogo.svg" alt="" width={18} height={18} />Nuravya</span>
                <PhoneIcon size={17} />
            </div>
            <div className="flex-1 px-4 pt-5">
                <p className="mb-4 text-center text-xs text-night/70">{day ?? "Today"}</p>
                <Conversation lines={lines} className="phone-chat" />
            </div>
            <div aria-hidden="true" className="mx-4 mb-7 flex items-center gap-3 rounded-full border border-night/15 bg-white py-2 pl-5 pr-2 text-sm text-night/70">
                <span className="mr-auto">Message Nuravya...</span>
                <Mic size={16} />
                <span className="grid size-8 place-items-center rounded-full bg-night text-white"><Send size={13} /></span>
            </div>
        </Phone>
    )
}
