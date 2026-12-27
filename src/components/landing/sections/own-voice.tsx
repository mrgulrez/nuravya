import { AudioLines, Check } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { OWN_VOICE } from "../content"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

// The loudness of a short spoken sentence: words, with pauses between them.
const WAVE = [8, 22, 48, 70, 54, 30, 12, 6, 28, 62, 88, 72, 44, 58, 34, 10, 6, 18, 52, 80, 96, 66, 40, 24, 46, 30, 8, 5, 20, 56, 74, 50, 36, 60, 42, 16, 6]

/** Voice cloning, with the real settings form shown as a picture. */
export function OwnVoice() {
    const { example } = OWN_VOICE
    return (
        <section id="your-voice" className="scroll-mt-20 bg-peach py-20 text-night md:py-32">
            <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
                <div>
                    <Heading className="max-w-[14ch]">{OWN_VOICE.title}</Heading>
                    <p className="mt-5 max-w-[46ch] text-lg leading-relaxed md:text-xl">{OWN_VOICE.description}</p>
                    <ol className="mt-10 space-y-6">
                        {OWN_VOICE.steps.map((step, index) => (
                            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-night font-semibold text-white">{index + 1}</span>
                                <div>
                                    <h3 className="pt-1.5 text-lg font-semibold">{step.title}</h3>
                                    <p className="mt-1 max-w-[46ch] leading-relaxed text-night/80">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <Button asChild size="lg"><Link href={OWN_VOICE.action.href}>{OWN_VOICE.action.label}</Link></Button>
                        <p>{OWN_VOICE.note}</p>
                    </div>
                </div>

                <div role="img" aria-label="The voice form in Nuravya's settings, filled in with a twelve second recording called My voice" className="mx-auto w-full max-w-md rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(15,29,71,0.35)] md:p-8">
                    <p className="text-sm font-semibold text-night/70">Voice name</p>
                    <p className="mt-1.5 rounded-xl border border-night/15 px-4 py-3 font-medium">{example.name}</p>
                    <p className="mt-5 text-sm font-semibold text-night/70">Language spoken in the clip</p>
                    <p className="mt-1.5 rounded-xl border border-night/15 px-4 py-3 font-medium">{example.language}</p>
                    <div className="mt-5 rounded-2xl bg-day p-4">
                        <div className="flex h-20 items-center gap-[3px]">
                            {WAVE.map((height, index) => <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-full bg-hour" />)}
                        </div>
                        <p className="mt-3 flex items-center justify-between gap-3 text-sm">
                            <span className="flex items-center gap-2 font-medium"><AudioLines aria-hidden="true" size={16} />{example.file}</span>
                            <span className="tabular-nums text-night/75">{example.length}</span>
                        </p>
                    </div>
                    <p className="mt-5 flex items-start gap-3 text-sm leading-relaxed">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-night text-white"><Check aria-hidden="true" size={14} strokeWidth={3} /></span>
                        {example.consent}
                    </p>
                    <p className="mt-6 rounded-full bg-night py-3.5 text-center font-semibold text-white">{example.button}</p>
                </div>
            </Container>
        </section>
    )
}
