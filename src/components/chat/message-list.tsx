"use client"

import { ArrowDown, Check, Copy, Loader2, Square, Volume2 } from "lucide-react"
import Link from "next/link"
import { Fragment, memo, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import ReactMarkdown, { defaultUrlTransform, type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { cn } from "@/lib/utils"
import { SPEAK_LIMIT, linkHelplines, timeLabel, type ChatMessage } from "./chat-core"

const MARKDOWN: Components = {
    h1: ({ node: _node, ...props }) => <p className="mb-2 mt-4 text-lg font-semibold first:mt-0" {...props} />,
    h2: ({ node: _node, ...props }) => <p className="mb-2 mt-4 text-lg font-semibold first:mt-0" {...props} />,
    h3: ({ node: _node, ...props }) => <p className="mb-2 mt-4 font-semibold first:mt-0" {...props} />,
    p: ({ node: _node, ...props }) => <p className="mb-3 last:mb-0" {...props} />,
    ul: ({ node: _node, ...props }) => <ul className="mb-3 ml-5 list-disc space-y-1 last:mb-0" {...props} />,
    ol: ({ node: _node, ...props }) => <ol className="mb-3 ml-5 list-decimal space-y-1 last:mb-0" {...props} />,
    pre: ({ node: _node, ...props }) => <pre className="mb-3 overflow-x-auto rounded-xl bg-white/60 p-3 text-sm last:mb-0" {...props} />,
    table: ({ node: _node, ...props }) => <div className="mb-3 overflow-x-auto last:mb-0"><table className="text-left text-[0.9375rem] [&_td]:py-1 [&_td]:pr-4 [&_th]:py-1 [&_th]:pr-4" {...props} /></div>,
    a: ({ node: _node, href, ...props }) => (
        <a href={href} className="font-semibold underline underline-offset-4" {...(href?.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} {...props} />
    ),
}

const PROBLEMS: Record<NonNullable<ChatMessage["problem"]>, string> = {
    offline: "Not sent. Check your connection.",
    failed: "Not sent. Something went wrong on our side.",
    "signed-out": "Not sent. Your sign-in has expired.",
    limit: "Not sent. You've used all of this month's messages.",
    "cut-off": "The connection dropped before this reply finished.",
}

type Actions = {
    playing: string | null
    loadingAudio: boolean
    onSpeak: (id: string, text: string) => void
    onRetry: (id: string, text: string) => void
    onSignIn: () => void
}

type MessageProps = Omit<Actions, "playing"> & { message: ChatMessage; name: string; isPlaying: boolean; streaming: boolean; canRetry: boolean }

const Message = memo(function Message({ message, name, isPlaying, streaming, canRetry, loadingAudio, onSpeak, onRetry, onSignIn }: MessageProps) {
    const fromUser = message.sender === "user"
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!copied) return
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(message.text)
            setCopied(true)
        } catch { /* The text can still be selected by hand. */ }
    }

    const action = "grid size-9 place-items-center rounded-full text-stone-500 transition-colors hover:bg-white hover:text-night"
    const link = "min-h-9 font-semibold text-night underline underline-offset-4"

    return (
        <li className={cn("flex max-w-[min(88%,36rem)] flex-col", fromUser ? "items-end self-end" : "items-start self-start")}>
            <div className={cn("max-w-full px-5 py-3.5 text-[1.0625rem] leading-relaxed [overflow-wrap:anywhere]", fromUser ? "whitespace-pre-wrap rounded-3xl rounded-br-md bg-night text-white" : "rounded-3xl rounded-bl-md bg-peach text-night", fromUser && message.problem && "opacity-70")}>
                <span className="sr-only">{fromUser ? "You: " : `${name}: `}</span>
                {fromUser ? message.text : (
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN} urlTransform={(url) => (url.startsWith("tel:") ? url : defaultUrlTransform(url))}>
                        {linkHelplines(message.text)}
                    </ReactMarkdown>
                )}
            </div>

            {message.problem && (
                <p role="alert" className="mt-1.5 flex flex-wrap items-center gap-x-3 px-2 text-[0.9375rem] text-red-700">
                    {PROBLEMS[message.problem]}
                    {fromUser && message.problem === "limit" && <Link href="/pricing" className={cn(link, "inline-flex items-center")}>See plans</Link>}
                    {fromUser && message.problem === "signed-out" && <button type="button" onClick={onSignIn} className={link}>Sign in</button>}
                    {fromUser && message.problem !== "limit" && canRetry && <button type="button" onClick={() => onRetry(message.id, message.text)} className={link}>Send again</button>}
                </p>
            )}

            {!fromUser && !streaming && (
                <div className="mt-1 flex items-center">
                    {message.text.length <= SPEAK_LIMIT && (
                        <button type="button" onClick={() => onSpeak(message.id, message.text)} aria-label={isPlaying ? "Stop reading aloud" : "Read aloud"} title={isPlaying ? "Stop" : "Read aloud"} className={action}>
                            {!isPlaying ? <Volume2 size={17} aria-hidden="true" /> : loadingAudio ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Square size={14} className="fill-current" aria-hidden="true" />}
                        </button>
                    )}
                    <button type="button" onClick={() => void copy()} aria-label={copied ? "Copied" : "Copy reply"} title={copied ? "Copied" : "Copy"} className={action}>
                        {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    </button>
                </div>
            )}
        </li>
    )
})

function Waiting({ name }: { name: string }) {
    const [slow, setSlow] = useState(false)
    useEffect(() => {
        const timer = setTimeout(() => setSlow(true), 6000)
        return () => clearTimeout(timer)
    }, [])
    return (
        <li className="flex flex-col items-start self-start">
            <span className="flex h-[3.25rem] items-center gap-1.5 rounded-3xl rounded-bl-md bg-peach px-5">
                {[0, 1, 2].map((dot) => <span key={dot} style={{ animationDelay: `${dot * 160}ms` }} className="size-2 animate-pulse rounded-full bg-night/60 motion-reduce:animate-none" />)}
                <span className="sr-only">{name} is writing</span>
            </span>
            {slow && <span className="mt-2 px-2 text-[0.9375rem] text-stone-600">Still connecting. The first reply can take up to a minute.</span>}
        </li>
    )
}

type MessageListProps = Actions & { messages: ChatMessage[]; replying: boolean; name: string; children: ReactNode }

/** The scrolling conversation. It follows new messages unless the person has scrolled up to read. */
export function MessageList({ messages, replying, name, children, playing, ...actions }: MessageListProps) {
    const scroller = useRef<HTMLDivElement>(null)
    const following = useRef(true)
    const [away, setAway] = useState(false)
    const last = messages.at(-1)
    const sentId = last?.sender === "user" ? last.id : null

    const onScroll = () => {
        const element = scroller.current
        if (!element) return
        following.current = element.scrollHeight - element.scrollTop - element.clientHeight < 96
        setAway(!following.current)
    }

    const toLatest = () => {
        following.current = true
        scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
    }

    // Sending a message or opening a conversation always returns to the newest one
    const first = messages[0]?.id
    useLayoutEffect(() => { following.current = true }, [sentId, first])
    useLayoutEffect(() => {
        const element = scroller.current
        if (element && messages.length && following.current) element.scrollTop = element.scrollHeight
    }, [messages, replying])

    return (
        <div className="relative min-h-0 flex-1">
            <div ref={scroller} onScroll={onScroll} tabIndex={0} role="region" aria-label="Conversation" className="h-full overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hour">
                {messages.length === 0 ? children : (
                    <ul className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 pb-8 pt-6 sm:px-6">
                        {messages.map((message, index) => {
                            const label = timeLabel(message.at, messages[index - 1]?.at)
                            const isLast = index === messages.length - 1
                            return (
                                <Fragment key={message.id}>
                                    {label && <li className="self-center py-3 text-sm text-stone-600">{label}</li>}
                                    <Message message={message} name={name} isPlaying={playing === message.id} streaming={replying && isLast} canRetry={!replying} {...actions} />
                                </Fragment>
                            )
                        })}
                        {replying && last?.sender === "user" && <Waiting name={name} />}
                    </ul>
                )}
            </div>
            {/* Read replies out once they are complete, not word by word */}
            <p aria-live="polite" className="sr-only">{!replying && last?.sender === "api" ? `${name} replied` : ""}</p>
            {away && messages.length > 0 && (
                <button type="button" onClick={toLatest} className="absolute bottom-3 left-1/2 flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-white px-5 font-semibold text-night shadow-lg ring-1 ring-night/10 hover:bg-day">
                    <ArrowDown size={17} aria-hidden="true" />Latest
                </button>
            )}
        </div>
    )
}
