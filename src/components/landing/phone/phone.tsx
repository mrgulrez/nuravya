import { cn } from "@/lib/utils"
import "./phone.css"

function StatusBar({ time }: { time: string }) {
    return (
        <div aria-hidden="true" className="relative z-10 flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[0.8125rem] font-semibold">
            <span>{time}</span>
            <span className="flex items-center gap-1.5">
                <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect y="7.5" width="2.8" height="3.5" rx=".7" /><rect x="4.4" y="5" width="2.8" height="6" rx=".7" /><rect x="8.8" y="2.5" width="2.8" height="8.5" rx=".7" /><rect x="13.2" width="2.8" height="11" rx=".7" opacity=".4" /></svg>
                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"><rect x=".5" y=".5" width="20" height="11" rx="3.2" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="12.5" height="8" rx="1.9" fill="currentColor" /><path d="M22 4v4c.9-.3 1.5-1.1 1.5-2S22.900 4.300 22 4Z" fill="currentColor" opacity=".6" /></svg>
            </span>
        </div>
    )
}

type PhoneProps = { time: string; dark?: boolean; className?: string; children: React.ReactNode }

/** A phone at real proportions (71 by 147 mm). What it shows matches the app's own screens. */
export function Phone({ time, dark = false, className, children }: PhoneProps) {
    return (
        <div className={cn("phone", className)}>
            <div className={cn("phone-screen flex flex-col", dark ? "phone-call text-white" : "bg-day text-night")}>
                <StatusBar time={time} />
                {children}
            </div>
        </div>
    )
}
