"use client"

import { LiveKitRoom, RoomAudioRenderer } from "@livekit/components-react"
import { Brain, ChevronDown, ChevronLeft, Menu, PanelLeft, Phone, SquarePen } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { CallInterface } from "@/components/chat/call-interface"
import { CharacterPanel, CompanionMark, NURAVYA_DEFAULT, type Character } from "@/components/chat/character-panel"
import { RingingSession, type Notice } from "@/components/chat/chat-core"
import { Composer } from "@/components/chat/composer"
import { ConversationList, ConversationSidebar } from "@/components/chat/conversation-sidebar"
import { MemoryPanel } from "@/components/chat/memory-panel"
import { MessageList } from "@/components/chat/message-list"
import { useConversation } from "@/components/chat/use-conversation"
import { Welcome } from "@/components/chat/welcome"
import { Button } from "@/components/ui/button"
import { SidePanel } from "@/components/ui/side-panel"
import { StatusModal } from "@/components/ui/success-modal"
import { apiFetch, apiGet, apiPost } from "@/lib/api"
import { hasCharacterDraft, takeStarter } from "@/lib/character-draft"
import { cn } from "@/lib/utils"

type Panel = "characters" | "memory" | "conversations" | null
type Briefing = { greeting: string; highlights: string[] }
type Call = { token: string; url: string } | "ringing" | null

const iconButton = "grid size-11 shrink-0 place-items-center rounded-full text-stone-700 transition-colors hover:bg-white hover:text-night"

export default function ChatPage() {
    const { user, nuravyaUser, loading: authLoading, loginWithGoogle } = useAuth()
    const router = useRouter()
    const signedOut = !authLoading && !user
    const plan = nuravyaUser?.plan ?? "free"
    const hasVoice = plan === "core" || plan === "pro"

    const [character, setCharacter] = useState<Character>(NURAVYA_DEFAULT)
    const [isUncapped, setIsUncapped] = useState(false)
    const isDefault = character.id === NURAVYA_DEFAULT.id
    const { sessionId, messages, replying, send, open, startNew } = useConversation({
        characterId: isDefault ? undefined : character.id,
        uncapped: plan === "pro" && (isUncapped || character.is_uncapped),
    })

    const [text, setText] = useState("")
    const input = useRef<HTMLTextAreaElement>(null)
    const [panel, setPanel] = useState<Panel>(null)
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [notice, setNotice] = useState<Notice | null>(null)
    const [briefing, setBriefing] = useState<Briefing | null>(null)

    const closePanel = useCallback(() => setPanel(null), [])
    const closeNotice = useCallback(() => setNotice(null), [])

    const signIn = useCallback(() => {
        loginWithGoogle().catch(() => { /* It already tells the person what went wrong */ })
    }, [loginWithGoogle])

    const askToUpgrade = useCallback((title: string) => {
        setNotice({ title, message: "It comes with Core and Pro. You can keep chatting by text for free.", action: { label: "See plans", onClick: () => router.push("/pricing") } })
    }, [router])

    // Pick up where the person left off: their companion, or words chosen on another page
    const savedCharacter = nuravyaUser?.selected_character_id
    useEffect(() => {
        if (!savedCharacter) return
        apiGet<Character[]>("/api/characters")
            .then((all) => { const saved = all.find((item) => item.id === savedCharacter); if (saved) setCharacter(saved) })
            .catch(() => { /* Nuravya is always available */ })
    }, [savedCharacter])

    useEffect(() => {
        const starter = takeStarter()
        if (starter) setText(starter)
    }, [])

    useEffect(() => {
        if (!user) return
        if (hasCharacterDraft()) setPanel("characters")
        apiGet<Briefing>("/api/briefing/today").then((today) => { if (today?.greeting) setBriefing(today) }).catch(() => { /* Optional */ })
    }, [user])

    const chooseCharacter = (next: Character) => {
        setPanel(null)
        setCharacter(next)
        // Someone new shouldn't answer in the middle of another companion's conversation
        if (next.id !== character.id && messages.length > 0) startNew()
        void apiFetch("/api/users/me", { method: "PUT", body: JSON.stringify({ selected_character_id: next.id === NURAVYA_DEFAULT.id ? "" : next.id }) }).catch(() => { /* It still applies to this visit */ })
    }

    const sendText = () => {
        if (authLoading) return
        // Their words stay in the box while they sign in
        if (!user) return signIn()
        void send(text.trim())
        setText("")
    }

    const newConversation = () => {
        setPanel(null)
        startNew()
        input.current?.focus()
    }

    // ─── Reading replies aloud ──────────────────────────────────
    const [playing, setPlaying] = useState<string | null>(null)
    const [loadingAudio, setLoadingAudio] = useState(false)
    const audio = useRef<HTMLAudioElement | null>(null)
    const wanted = useRef<string | null>(null)

    const stopAudio = useCallback(() => {
        wanted.current = null
        audio.current?.pause()
        setPlaying(null)
        setLoadingAudio(false)
    }, [])
    useEffect(() => () => { wanted.current = null; audio.current?.pause() }, [])
    useEffect(() => stopAudio, [sessionId, stopAudio])

    const speak = useCallback(async (id: string, words: string) => {
        if (!hasVoice) return askToUpgrade("Hear replies read aloud")
        const stopping = wanted.current === id
        stopAudio()
        if (stopping) return
        wanted.current = id
        setPlaying(id)
        setLoadingAudio(true)
        try {
            const { audio_b64 } = await apiPost<{ audio_b64: string }>("/api/chat/speak", { text: words })
            if (wanted.current !== id) return
            audio.current = new Audio(`data:audio/mp3;base64,${audio_b64}`)
            audio.current.onended = stopAudio
            await audio.current.play()
            setLoadingAudio(false)
        } catch {
            if (wanted.current !== id) return
            stopAudio()
            setNotice({ title: "That reply couldn't be read aloud", message: "Try again in a moment. If it keeps happening, you may have used this month's voice minutes." })
        }
    }, [askToUpgrade, hasVoice, stopAudio])

    // ─── Calls ──────────────────────────────────────────────────
    const [call, setCall] = useState<Call>(null)
    // Counts calls, so an answer for one that was hung up is ignored
    const callId = useRef(0)
    const ringer = useRef<RingingSession | null>(null)

    const stopRinging = useCallback(() => { ringer.current?.stop(); ringer.current = null }, [])
    const endCall = useCallback(() => { callId.current++; stopRinging(); setCall(null) }, [stopRinging])
    useEffect(() => stopRinging, [stopRinging])

    const startCall = async () => {
        if (authLoading || call) return
        if (!user) return signIn()
        if (!hasVoice) return askToUpgrade("Talk out loud with Nuravya")
        stopAudio()
        const id = ++callId.current
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            stream.getTracks().forEach((track) => track.stop()) // Only asking for permission
        } catch {
            setNotice({ title: "Calls need your microphone", message: "Allow the microphone for Nuravya in your browser or phone settings, then call again." })
            return
        }
        if (callId.current !== id) return
        setCall("ringing")
        ringer.current = new RingingSession()
        ringer.current.start()
        try {
            const response = await apiFetch("/api/voice/token", { method: "POST", body: JSON.stringify({ character_id: isDefault ? undefined : character.id }) })
            if (callId.current !== id) return
            if (response.status === 429) {
                endCall()
                setNotice({ title: "You've used this month's voice minutes", message: "They start again next month. You can keep chatting by text." })
                return
            }
            if (!response.ok) throw new Error(`Voice token returned ${response.status}`)
            const { token, livekit_url } = await response.json()
            if (callId.current === id) setCall({ token, url: livekit_url })
        } catch (error) {
            console.error(error)
            if (callId.current !== id) return
            endCall()
            setNotice({ title: "The call didn't connect", message: "Check your connection and try again in a minute." })
        }
    }

    /** The room closed by itself: time ran out, or the connection was lost. */
    const callDropped = (title: string, message: string) => {
        if (!call) return
        endCall()
        setNotice({ title, message })
    }

    const list = {
        currentSession: sessionId,
        busy: replying,
        onNew: newConversation,
        onOpen: (...conversation: Parameters<typeof open>) => { setPanel(null); open(...conversation) },
    }

    return (
        <>
            {user && sidebarOpen && <ConversationSidebar {...list} onClose={() => setSidebarOpen(false)} />}
            <main inert={call !== null} className={cn("fixed inset-0 z-[100] flex flex-col bg-day text-night", user && sidebarOpen && "lg:left-72")}>
                <header className="flex shrink-0 items-center gap-1 px-2 pt-safe sm:px-4">
                    <div className="flex h-16 min-w-0 flex-1 items-center gap-1">
                        {user ? (
                            <>
                                <button type="button" onClick={() => setPanel("conversations")} aria-label="Conversations" className={cn(iconButton, "lg:hidden")}><Menu size={22} aria-hidden="true" /></button>
                                {!sidebarOpen && <button type="button" onClick={() => setSidebarOpen(true)} aria-label="Show conversations" className={cn(iconButton, "hidden lg:grid")}><PanelLeft size={20} aria-hidden="true" /></button>}
                            </>
                        ) : (
                            <Link href="/" aria-label="Back to home" className={iconButton}><ChevronLeft size={24} aria-hidden="true" /></Link>
                        )}
                        <button type="button" onClick={() => (user ? setPanel("characters") : signIn())} disabled={replying} className="flex min-h-12 min-w-0 items-center gap-3 rounded-full py-1 pl-1 pr-4 text-left transition-colors hover:bg-white">
                            <CompanionMark character={character} />
                            <span className="min-w-0">
                                <span className="flex items-center gap-1 font-semibold leading-tight"><span className="truncate">{character.name}</span><ChevronDown size={16} className="shrink-0" aria-hidden="true" /></span>
                                {character.description && <span className="block truncate text-sm leading-tight text-stone-600">{character.description}</span>}
                                <span className="sr-only">Change companion</span>
                            </span>
                        </button>
                    </div>
                    {messages.length > 0 && <button type="button" onClick={newConversation} disabled={replying} aria-label="New conversation" title="New conversation" className={cn(iconButton, "disabled:opacity-50", sidebarOpen && "lg:hidden")}><SquarePen size={20} aria-hidden="true" /></button>}
                    {user && <button type="button" onClick={() => setPanel("memory")} aria-label="What Nuravya remembers" title="What Nuravya remembers" className={iconButton}><Brain size={21} aria-hidden="true" /></button>}
                    <button type="button" onClick={() => void startCall()} aria-label={`Call ${character.name}`} className="flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-peach font-semibold transition-colors hover:bg-glow sm:px-5">
                        <Phone size={18} aria-hidden="true" /><span className="hidden sm:inline">Call</span>
                    </button>
                </header>

                {messages.length > 0 && <h1 className="sr-only">Chat with {character.name}</h1>}
                <MessageList messages={messages} replying={replying} name={character.name} playing={playing} loadingAudio={loadingAudio} onSpeak={speak} onRetry={(id, words) => void send(words, id)} onSignIn={signIn}>
                    <Welcome companion={isDefault ? undefined : character} briefing={briefing} onPick={(words) => { setText(words); input.current?.focus() }} />
                </MessageList>

                <div className="shrink-0 pb-safe">
                    <div className="mx-auto w-full max-w-3xl px-3 pb-3 sm:px-6 sm:pb-5">
                        {signedOut && (
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-peach px-5 py-3.5">
                                <p className="font-medium">Sign in to send your first message. Text chat is free.</p>
                                <Button size="sm" onClick={signIn}>Continue with Google</Button>
                            </div>
                        )}
                        <Composer input={input} value={text} onChange={setText} onSend={sendText} busy={replying} name={character.name} onNotice={setNotice} />
                        <p className="mt-2 px-4 text-center text-sm text-stone-600">Nuravya is an AI and can get things wrong.</p>
                    </div>
                </div>
            </main>

            {user && (
                <>
                    <SidePanel side="left" open={panel === "conversations"} onClose={closePanel} title="Conversations"><ConversationList {...list} /></SidePanel>
                    <CharacterPanel isOpen={panel === "characters"} onClose={closePanel} selectedCharacter={character} onSelectCharacter={chooseCharacter} canUncap={plan === "pro"} isUncapped={isUncapped} onToggleUncapped={setIsUncapped} />
                    <MemoryPanel isOpen={panel === "memory"} onClose={closePanel} />
                </>
            )}

            {call && (
                <div role="dialog" aria-modal="true" aria-label={`Call with ${character.name}`} className="fixed inset-0 z-[200] bg-abyss">
                    <LiveKitRoom
                        serverUrl={call === "ringing" ? undefined : call.url}
                        token={call === "ringing" ? undefined : call.token}
                        connect={call !== "ringing"}
                        audio
                        video={false}
                        onConnected={stopRinging}
                        onDisconnected={() => callDropped("The call ended", "You may have run out of voice minutes, or the connection dropped. You can carry on by text.")}
                        onError={() => callDropped("The call didn't connect", "Check your connection and microphone, then try again in a minute.")}
                        className="flex h-full w-full flex-col items-center justify-between"
                    >
                        <CallInterface characterName={isDefault ? undefined : character.name} onEndCall={endCall} onNotice={setNotice} />
                        <RoomAudioRenderer />
                    </LiveKitRoom>
                </div>
            )}

            <StatusModal isOpen={notice !== null} onClose={closeNotice} title={notice?.title ?? ""} message={notice?.message ?? ""} variant="error" action={notice?.action} />
        </>
    )
}
