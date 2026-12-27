import { Heading } from "@/components/landing/ui/heading"
import { CHAT_SUGGESTIONS } from "./chat-core"

type WelcomeProps = { companion?: { name: string; description?: string }; briefing?: { greeting: string; highlights: string[] } | null; onPick: (text: string) => void }

/** What an empty conversation shows: today's note from Nuravya, and a few ways to begin. */
export function Welcome({ companion, briefing, onPick }: WelcomeProps) {
    return (
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-end px-5 pb-8 pt-10 sm:px-7 md:justify-center">
            <Heading as="h1" className="text-[clamp(2.1rem,8vw,3.5rem)] leading-[1.05]">{companion ? `Say hello to ${companion.name}.` : "What's on your mind?"}</Heading>
            {companion?.description && <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-stone-600">{companion.description}</p>}
            {!companion && briefing && (
                <div className="mt-4 max-w-[52ch] text-lg leading-relaxed text-stone-600">
                    <p>{briefing.greeting}</p>
                    {briefing.highlights.length > 0 && <ul className="mt-3 list-disc pl-5 text-base">{briefing.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
                </div>
            )}
            <ul aria-label="Ways to begin" className="mt-8 flex flex-wrap gap-2.5">
                {CHAT_SUGGESTIONS.map((text) => (
                    <li key={text}>
                        <button type="button" onClick={() => onPick(text)} className="min-h-11 rounded-full bg-white px-5 py-2.5 text-left font-medium text-night ring-1 ring-stone-300 transition-colors hover:bg-peach hover:ring-peach">{text}</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
