"use client"

import { ArrowUp, Mic, Square } from "lucide-react"
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react"
import { cn } from "@/lib/utils"
import { MESSAGE_LIMIT, type Notice } from "./chat-core"

/* Chrome and Safari ship speech recognition under a prefix, and TypeScript has no types for it. */
type Recognition = {
    continuous: boolean
    interimResults: boolean
    lang: string
    start: () => void
    stop: () => void
    abort: () => void
    onend: (() => void) | null
    onerror: ((event: { error: string }) => void) | null
    onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
}

const recognitionClass = () => {
    const source = window as unknown as Record<string, (new () => Recognition) | undefined>
    return source.SpeechRecognition ?? source.webkitSpeechRecognition
}

/** Whether a browser can dictate never changes while the page is open. */
const noChanges = () => () => {}

function fitToText(element: HTMLTextAreaElement) {
    element.style.height = "auto"
    element.style.height = `${element.scrollHeight}px`
}

type ComposerProps = {
    input: RefObject<HTMLTextAreaElement | null>
    value: string
    onChange: (value: string | ((previous: string) => string)) => void
    onSend: () => void
    busy: boolean
    name: string
    onNotice: (notice: Notice) => void
}

export function Composer({ input, value, onChange, onSend, busy, name, onNotice }: ComposerProps) {
    const canDictate = useSyncExternalStore(noChanges, () => Boolean(recognitionClass()), () => false)
    const [listening, setListening] = useState(false)
    const recognition = useRef<Recognition | null>(null)
    const left = MESSAGE_LIMIT - value.length
    const canSend = Boolean(value.trim()) && !busy && left >= 0

    useEffect(() => () => recognition.current?.abort(), [])

    // Grow with the text, up to the max height set below
    useLayoutEffect(() => {
        if (input.current) fitToText(input.current)
    }, [input, value])

    const dictate = () => {
        if (listening) return recognition.current?.stop()
        const Recognizer = recognitionClass()
        if (!Recognizer) return
        const session = new Recognizer()
        session.continuous = true
        session.interimResults = false
        session.lang = navigator.language || "en-IN"
        session.onend = () => setListening(false)
        session.onerror = ({ error }) => {
            if (error === "not-allowed") onNotice({ title: "Your microphone is blocked", message: "Allow the microphone for this site in your browser settings, then try again. You can keep typing in the meantime." })
            else if (error !== "no-speech" && error !== "aborted") onNotice({ title: "Dictation stopped", message: "Your browser couldn't turn speech into text just now. Try again, or type instead." })
        }
        session.onresult = ({ results, resultIndex }) => {
            const heard = Array.from({ length: results.length - resultIndex }, (_, offset) => results[resultIndex + offset][0].transcript.trim()).join(" ")
            onChange((previous) => (previous.trim() ? `${previous.trimEnd()} ${heard}` : heard))
        }
        recognition.current = session
        try {
            session.start()
            setListening(true)
        } catch { setListening(false) }
    }

    const send = () => {
        if (!canSend) return
        // Otherwise words still being recognised would land in the emptied box
        recognition.current?.abort()
        onSend()
    }

    return (
        <form onSubmit={(event) => { event.preventDefault(); send() }}>
            <div className="flex items-end gap-1 rounded-[1.75rem] border border-stone-300 bg-white p-1.5 transition-shadow focus-within:border-hour focus-within:ring-2 focus-within:ring-hour/25">
                <textarea
                    ref={input}
                    value={value}
                    rows={1}
                    aria-label={`Message ${name}`}
                    placeholder={listening ? "Listening. Say what's on your mind." : `Message ${name}`}
                    onChange={(event) => onChange(event.target.value)}
                    onKeyDown={(event) => {
                        // Phone keyboards have no Shift + Enter, so there Enter adds a line. While an Indian-language keyboard is composing, Enter picks a word.
                        if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || window.matchMedia("(pointer: coarse)").matches) return
                        event.preventDefault()
                        send()
                    }}
                    className="max-h-44 min-h-11 flex-1 resize-none bg-transparent px-4 py-2.5 text-[1.0625rem] leading-6 text-night placeholder:text-stone-500 focus-visible:!shadow-none focus-visible:!outline-none"
                />
                {canDictate && (
                    <button type="button" onClick={dictate} aria-pressed={listening} aria-label={listening ? "Stop dictating" : "Dictate"} title={listening ? "Stop dictating" : "Dictate"} className={cn("grid size-11 shrink-0 place-items-center rounded-full transition-colors", listening ? "bg-peach text-night" : "text-stone-600 hover:bg-day hover:text-night")}>
                        {listening ? <Square size={15} className="fill-current" aria-hidden="true" /> : <Mic size={20} aria-hidden="true" />}
                    </button>
                )}
                <button type="submit" disabled={!canSend} aria-label="Send message" className="grid size-11 shrink-0 place-items-center rounded-full bg-night text-white transition-colors hover:bg-hour disabled:bg-stone-100 disabled:text-stone-500">
                    <ArrowUp size={21} aria-hidden="true" />
                </button>
            </div>
            {left < 300 && <p role="status" className={cn("mt-2 px-4 text-sm", left < 0 ? "text-red-700" : "text-stone-600")}>{left < 0 ? `${-left} characters too long. Split it into two messages.` : `${left} characters left`}</p>}
        </form>
    )
}
