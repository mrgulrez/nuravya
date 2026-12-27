"use client"

import { Pause, Play } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useVoicePreview } from "@/components/landing/interactive/use-voice-preview"
import { CallPhone } from "@/components/landing/phone/call-phone"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { Button } from "@/components/ui/button"
import { saveCharacterDraft, saveStarter } from "@/lib/character-draft"
import type { Companion } from "@/lib/companions"

export function CompanionProfile({ companion }: { companion: Companion }) {
    const router = useRouter()
    const { playingId, failed, toggle, readLevel } = useVoicePreview()
    const isPlaying = playingId !== null
    const Icon = isPlaying ? Pause : Play

    const add = (starter?: string) => {
        saveCharacterDraft({ name: companion.name, previewSrc: companion.voice.src, description: companion.manner, prompt: companion.prompt })
        if (starter) saveStarter(starter)
        router.push("/chat")
    }

    return (
        <main className="text-night">
            <section style={{ background: companion.color }} className="overflow-hidden pt-10 md:pt-32">
                <Container className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_auto]">
                    <div className="pb-4 lg:pb-24">
                        <Link href="/discover" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All companions</Link>
                        <Heading as="h1" className="mt-6">{companion.name}</Heading>
                        <p className="mt-6 max-w-[26ch] text-2xl font-medium leading-snug md:text-3xl">“{companion.line}”</p>
                        <p className="mt-6 max-w-[50ch] text-lg leading-relaxed">{companion.about}</p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Button size="lg" onClick={() => add()}>Add {companion.name} to my chats</Button>
                            <Button size="lg" variant="outline" className="bg-white" onClick={() => void toggle({ ...companion.voice, id: companion.id })}>
                                <Icon size={16} fill="currentColor" aria-hidden="true" className="mr-2" />{isPlaying ? "Pause voice" : "Hear the voice"}
                            </Button>
                        </div>
                        <p role="status" className="mt-3 min-h-6 font-medium">{failed ? "That voice didn't play. Check your connection and try again." : ""}</p>
                        <p className="max-w-[50ch]">{companion.name} is an AI character. Text chat is free, and voice calls come with Core and Pro.</p>
                    </div>
                    <div className="-mb-32 flex justify-center">
                        <CallPhone custom name={companion.name} speaking={isPlaying} getVoice={readLevel} />
                    </div>
                </Container>
            </section>

            <section className="bg-white py-20 md:py-28">
                <Container className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <Heading className="max-w-[14ch]">Start with one of these.</Heading>
                        <ul className="mt-8">
                            {companion.starters.map((starter) => (
                                <li key={starter} className="border-t border-night/15">
                                    <button type="button" onClick={() => add(starter)} className="w-full py-5 text-left text-xl leading-snug underline-offset-4 hover:underline">{starter}</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <dl className="flex flex-col gap-9 lg:pt-4">
                        <div><dt className="text-xl font-semibold">Way of talking</dt><dd className="mt-2 text-lg text-night/80">{companion.manner}</dd></div>
                        <div><dt className="text-xl font-semibold">Likes talking about</dt><dd className="mt-2 text-lg text-night/80">{companion.interests.join(", ")}</dd></div>
                        <div><dt className="text-xl font-semibold">Voice</dt><dd className="mt-2 text-lg text-night/80">{companion.voice.label}. You can pick another one before you save.</dd></div>
                        <div><dt className="text-xl font-semibold">Yours to change</dt><dd className="mt-2 max-w-[44ch] text-lg leading-relaxed text-night/80">Adding {companion.name} makes a copy in your account. Rename it, rewrite it, or delete it whenever you like.</dd></div>
                    </dl>
                </Container>
            </section>
        </main>
    )
}
