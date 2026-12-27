import { cn } from "@/lib/utils"
import type { Line } from "../content"

/** A short exchange. Speaker names are read out, since colour alone can't carry them. */
type ConversationProps = { lines: readonly Line[]; onDark?: boolean; className?: string }

export function Conversation({ lines, onDark = false, className }: ConversationProps) {
    return (
        <ul className={cn("flex flex-col gap-3", className)}>
            {lines.map((line) => (
                <li
                    key={line.text}
                    className={cn(
                        "max-w-[34ch] px-5 py-3.5 text-[1.0625rem] leading-snug",
                        line.from === "you"
                            ? cn("self-end rounded-3xl rounded-br-md", onDark ? "bg-white text-night" : "bg-night text-white")
                            : "self-start rounded-3xl rounded-bl-md bg-peach text-night",
                    )}
                >
                    <span className="sr-only">{line.from === "you" ? "You: " : "Nuravya: "}</span>
                    {line.text}
                </li>
            ))}
        </ul>
    )
}
