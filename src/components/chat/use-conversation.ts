"use client"

import { useCallback, useRef, useState } from "react"
import { apiFetch } from "@/lib/api"
import { newSessionId, problemFor, type ChatMessage } from "./chat-core"

type Companion = { characterId?: string; uncapped: boolean }

let count = 0
const newId = () => `${Date.now()}-${count++}`

/** One conversation: its messages, sending, and what went wrong if sending failed. */
export function useConversation({ characterId, uncapped }: Companion) {
    const [sessionId, setSessionId] = useState(newSessionId)
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [replying, setReplying] = useState(false)
    // A reply that arrives after the person has moved on must not land in the new conversation
    const session = useRef(sessionId)

    const open = useCallback((id: string, history: ChatMessage[]) => {
        session.current = id
        setSessionId(id)
        setMessages(history)
        setReplying(false)
    }, [])

    const startNew = useCallback(() => open(newSessionId(), []), [open])

    const send = useCallback(async (text: string, retryOf?: string) => {
        const target = session.current
        const message: ChatMessage = { id: newId(), sender: "user", text, at: new Date().toISOString() }
        const replyId = newId()
        let reply = ""

        const update = (change: (messages: ChatMessage[]) => ChatMessage[]) => {
            if (session.current === target) setMessages(change)
        }
        const showReply = (problem?: ChatMessage["problem"]) => update((all) => {
            const next: ChatMessage = { id: replyId, sender: "api", text: reply, at: new Date().toISOString(), problem }
            return all.at(-1)?.id === replyId ? [...all.slice(0, -1), next] : [...all, next]
        })

        update((all) => [...all.filter((item) => item.id !== retryOf), message])
        setReplying(true)

        let problem: ChatMessage["problem"] = "offline"
        try {
            const response = await apiFetch("/api/chat", {
                method: "POST",
                body: JSON.stringify({ message: text, session_id: target, is_uncapped: uncapped, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, ...(characterId && { character_id: characterId }) }),
            })
            problem = response.ok ? "failed" : problemFor(response.status)
            if (!response.ok) throw new Error(`Chat returned ${response.status}`)

            if (response.body) {
                const reader = response.body.getReader()
                const decoder = new TextDecoder()
                for (;;) {
                    const { value, done } = await reader.read()
                    reply += decoder.decode(value, { stream: !done })
                    if (reply) showReply()
                    if (done) break
                }
            } else {
                // The Android app's native requests arrive whole
                reply = await response.text()
                if (reply) showReply()
            }
            if (!reply) throw new Error("Chat returned an empty reply")
        } catch (error) {
            console.error(error)
            if (reply) showReply("cut-off")
            else update((all) => all.map((item) => (item.id === message.id ? { ...item, problem } : item)))
        } finally {
            if (session.current === target) setReplying(false)
        }
    }, [characterId, uncapped])

    return { sessionId, messages, replying, send, open, startNew }
}
