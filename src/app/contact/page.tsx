"use client"

import Link from "next/link"
import { useState } from "react"
import { Container } from "@/components/landing/ui/container"
import { Heading } from "@/components/landing/ui/heading"
import { PublicPage } from "@/components/site/public-page"
import { Button } from "@/components/ui/button"
import { CONTACT_TOPICS } from "@/lib/contact-topics"
import { BRAND } from "@/lib/site.config"

type Topic = (typeof CONTACT_TOPICS)[number]
type Status = "idle" | "sending" | "sent" | { error: string }

const FALLBACK = `Your message wasn't sent. Check your connection and try again, or email ${BRAND.email.hello}.`

/** What helps us answer the first time. */
const HINTS: Record<Topic, string> = {
    "A question": "Ask it however it comes out.",
    "Something broke": "What were you doing, what happened, and which phone or browser do you use?",
    "An idea": "What would you like it to do?",
    "My account": "Write from the email you sign in with. Never send us a password.",
    "A security problem": "Tell us how to reproduce it. Please don't include anyone's private data.",
    "Something else": "We're listening.",
}

const line = "w-full rounded-none border-0 border-b border-night/40 bg-transparent px-0 py-2.5 text-lg text-night focus-visible:border-night"
const mail = "inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4"

export default function ContactPage() {
    const [status, setStatus] = useState<Status>("idle")
    const [topic, setTopic] = useState<Topic>("A question")

    const send = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))
        setStatus("sending")
        try {
            // Relative URL on purpose: this is a Next.js route, not the Python API.
            const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body })
            if (!response.ok) {
                const problem = await response.json().catch(() => null)
                setStatus({ error: problem?.error || FALLBACK })
                return
            }
            setStatus("sent")
        } catch {
            setStatus({ error: FALLBACK })
        }
    }

    const letter = (
        <section className="bg-peach pb-20 pt-14 text-night md:pb-28 md:pt-40">
            <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
                <div>
                    <Heading as="h1" className="max-w-[9ch] text-[clamp(3rem,13vw,4.5rem)] leading-[1] lg:text-[clamp(4rem,7vw,6.5rem)] lg:leading-[0.98]">Write to us.</Heading>
                    <p className="mt-6 max-w-[36ch] text-lg leading-relaxed md:text-xl">A question, an idea, something that broke. It goes to the people who make Nuravya, and we reply by email.</p>
                    <dl className="mt-10 space-y-5">
                        <div><dt>Anything at all</dt><dd><a href={`mailto:${BRAND.email.hello}`} className={mail}>{BRAND.email.hello}</a></dd></div>
                        <div><dt>Help with your account</dt><dd><a href={`mailto:${BRAND.email.support}`} className={mail}>{BRAND.email.support}</a></dd></div>
                    </dl>
                </div>

                <div className="rounded-[2rem] bg-white p-7 md:p-12">
                    {status === "sent" ? (
                        <div role="status" className="flex min-h-[24rem] flex-col items-start justify-center">
                            <h2 className="landing-display text-4xl leading-[1.05] md:text-5xl">It&apos;s on its way.</h2>
                            <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-night/80">We&apos;ll reply to the email address you gave us.</p>
                            <Button type="button" variant="outline" className="mt-8" onClick={() => setStatus("idle")}>Write another</Button>
                        </div>
                    ) : (
                        <form onSubmit={send}>
                            <div className="absolute -left-[9999px]" aria-hidden="true">
                                <label htmlFor="contact-website">Website</label>
                                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                            </div>
                            <fieldset>
                                <legend className="text-lg font-semibold">It&apos;s about</legend>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {CONTACT_TOPICS.map((item) => (
                                        <label key={item} className="flex min-h-11 cursor-pointer items-center rounded-full border border-night/25 px-5 transition-colors hover:bg-day has-[:checked]:border-night has-[:checked]:bg-night has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-hour has-[:focus-visible]:ring-offset-2">
                                            <input type="radio" name="topic" value={item} checked={topic === item} onChange={() => setTopic(item)} className="sr-only" />{item}
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                            <label htmlFor="message" className="mt-9 block text-lg font-semibold">Dear Nuravya team,</label>
                            <p id="message-hint" className="mt-1 text-night/75">{HINTS[topic]}</p>
                            <textarea id="message" name="message" aria-describedby="message-hint" required minLength={10} maxLength={4000} rows={6} className={`${line} mt-2 resize-y leading-relaxed`} />
                            <div className="mt-8 grid gap-7 sm:grid-cols-2">
                                <div><label htmlFor="name" className="font-semibold">Your name</label><input id="name" name="firstName" autoComplete="name" required maxLength={80} className={line} /></div>
                                <div><label htmlFor="email" className="font-semibold">Your email</label><input id="email" name="email" type="email" autoComplete="email" required className={line} /></div>
                            </div>
                            <Button type="submit" size="lg" disabled={status === "sending"} className="mt-10">{status === "sending" ? "Sending..." : "Send message"}</Button>
                            <div role="alert">{typeof status === "object" && <p className="mt-5 text-lg font-semibold text-red-700">{status.error}</p>}</div>
                        </form>
                    )}
                </div>
            </Container>
        </section>
    )

    return (
        <PublicPage hero={letter}>
            <section className="bg-night py-14 text-white md:py-16">
                <Container className="flex flex-col gap-x-16 gap-y-4 md:flex-row md:items-center md:justify-between">
                    <p className="max-w-[52ch] text-lg leading-relaxed md:text-xl">If you&apos;re in danger or thinking of hurting yourself, please don&apos;t wait for our reply. In India, call <a href="tel:112" className="font-semibold underline underline-offset-4 focus-visible:outline-white">112</a>, or Tele-MANAS on <a href="tel:14416" className="font-semibold underline underline-offset-4 focus-visible:outline-white">14416</a>.</p>
                    <Link href="/science#helplines" className="inline-flex min-h-11 shrink-0 items-center font-semibold underline underline-offset-4 focus-visible:outline-white">Helplines in other countries</Link>
                </Container>
            </section>
        </PublicPage>
    )
}
