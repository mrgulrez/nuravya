import { ArrowUp, ChevronDown, Menu, Mic, Phone as PhoneIcon } from "lucide-react"
import Image from "next/image"
import type { Line } from "../content"
import { Conversation } from "../ui/conversation"
import { Phone } from "./phone"

type ChatPhoneProps = { time: string; day?: string; lines: readonly Line[]; companion?: { name: string; color: string }; className?: string }

export function ChatHeader({ companion }: Pick<ChatPhoneProps, "companion">) {
    return (
        <div aria-hidden="true" className="flex shrink-0 items-center gap-2.5 px-4 pb-2 pt-1">
            <Menu size={18} />
            <span style={{ background: companion?.color }} className="grid size-8 place-items-center rounded-full bg-peach text-sm font-semibold">{companion ? companion.name[0] : <Image src="/images/NuravyaLogo.svg" alt="" width={16} height={16} />}</span>
            <span className="mr-auto flex items-center gap-1 text-sm font-semibold">{companion?.name ?? "Nuravya"}<ChevronDown size={13} /></span>
            <span className="grid size-8 place-items-center rounded-full bg-peach"><PhoneIcon size={14} /></span>
        </div>
    )
}

export function ChatBox({ name = "Nuravya" }: { name?: string }) {
    return (
        <div aria-hidden="true" className="mx-4 mb-7 flex items-center gap-3 rounded-full border border-night/15 bg-white py-2 pl-5 pr-2 text-sm text-night/70">
            <span className="mr-auto">Message {name}</span>
            <Mic size={16} />
            <span className="grid size-8 place-items-center rounded-full bg-night text-white"><ArrowUp size={15} /></span>
        </div>
    )
}

/** The app's chat screen. Keep in step with app/chat/page.tsx. */
export function ChatPhone({ time, day, lines, companion, className }: ChatPhoneProps) {
    return (
        <Phone time={time} className={className}>
            <ChatHeader companion={companion} />
            <div className="flex-1 px-4 pt-5">
                <p className="mb-4 text-center text-xs text-night/70">{day ?? "Today"}</p>
                <Conversation lines={lines} className="phone-chat" />
            </div>
            <ChatBox name={companion?.name} />
        </Phone>
    )
}
