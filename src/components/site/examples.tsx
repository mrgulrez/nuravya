import { Bell, Check, Mic, PhoneOff } from "lucide-react"

/** Illustrations of real screens, with invented content. They are pictures, not controls. */
const card = "rounded-3xl bg-white p-6 text-night"

export function BriefingExample() {
    return (
        <div className={card}>
            <p className="text-xl font-semibold leading-snug">Good morning, Asha. Today&apos;s the interview you practised for.</p>
            <ul className="mt-5 flex flex-col gap-3 text-night/80">
                <li>You said the first five minutes worry you most.</li>
                <li>Reminder at 10: leave early, the train was late last time.</li>
            </ul>
        </div>
    )
}

export function GoalExample() {
    return (
        <div className={card}>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-lg font-semibold">Run 5k without stopping</p>
                    <p className="mt-1 text-night/75">By 30 March. Last note: “Made it to 3k.”</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-night text-white"><Check size={18} aria-hidden="true" /></span>
            </div>
        </div>
    )
}

export function RemindersExample() {
    return (
        <div className={`${card} flex items-center gap-4`}>
            <Bell size={20} aria-hidden="true" className="shrink-0 text-amber-600" />
            <p><span className="font-semibold">Call Dad back</span><br /><span className="text-night/75">Today at 7 PM</span></p>
        </div>
    )
}

const LEVELS = [18, 34, 58, 40, 76, 92, 64, 84, 48, 70, 38, 56, 28, 44, 20]

export function CallExample() {
    return (
        <div className="rounded-3xl bg-night px-6 py-10 text-center text-white">
            <p className="text-2xl font-semibold">Nuravya</p>
            <p className="mt-1 text-white/80">12:04</p>
            <div aria-hidden="true" className="my-9 flex h-24 items-center justify-center gap-1.5">
                {LEVELS.map((level, index) => <span key={index} style={{ height: `${level}%` }} className="w-1.5 rounded-full bg-glow" />)}
            </div>
            <div aria-hidden="true" className="flex justify-center gap-5">
                <span className="grid size-14 place-items-center rounded-full bg-white/15"><Mic size={22} /></span>
                <span className="grid size-14 place-items-center rounded-full bg-red-600"><PhoneOff size={22} /></span>
            </div>
        </div>
    )
}

export function JournalExample() {
    return (
        <div className={card}>
            <p className="font-semibold text-hour">Thursday 12 March</p>
            <p className="mt-4 text-lg leading-relaxed">
                You were nervous this morning and proud by the evening. The interview went better than the one in your head. You laughed about the train, and you called your dad.
            </p>
            <p className="mt-5 text-night/75">Feeling relieved</p>
        </div>
    )
}
