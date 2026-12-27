"use client"

import { useState } from "react"
import { Block, PublicPage } from "@/components/site/public-page"
import { Button } from "@/components/ui/button"
import { BRAND } from "@/lib/site.config"

const field = "w-full rounded-2xl border border-stone-200 bg-white px-5 py-3.5 text-lg text-night"
type Status = "idle" | "sending" | "sent" | { error: string }

const FALLBACK = `Your message wasn't sent. Check your connection and try again, or email ${BRAND.email.hello}.`

export default function ContactPage() {
    const [status, setStatus] = useState<Status>("idle")

    const send = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = event.currentTarget
        setStatus("sending")
        try {
            // Relative URL on purpose: this is a Next.js route, not the Python API.
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            })
            if (!response.ok) {
                const body = await response.json().catch(() => null)
                setStatus({ error: body?.error || FALLBACK })
                return
            }
            form.reset()
            setStatus("sent")
        } catch {
            setStatus({ error: FALLBACK })
        }
    }

    return (
        <PublicPage title="Say hello." description="A question, an idea, something that broke. Write to us and we'll reply by email.">
            <Block>
                <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
                    <form onSubmit={send} className="flex flex-col gap-6">
                        <div className="absolute -left-[9999px]" aria-hidden="true">
                            <label htmlFor="contact-website">Website</label>
                            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2">
                            <div>
                                <label htmlFor="first-name" className="mb-2 block font-semibold">First name</label>
                                <input id="first-name" name="firstName" autoComplete="given-name" required className={field} />
                            </div>
                            <div>
                                <label htmlFor="last-name" className="mb-2 block font-semibold">Last name</label>
                                <input id="last-name" name="lastName" autoComplete="family-name" required className={field} />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="mb-2 block font-semibold">Email</label>
                            <input id="email" name="email" type="email" autoComplete="email" required className={field} />
                        </div>
                        <div>
                            <label htmlFor="message" className="mb-2 block font-semibold">Message</label>
                            <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={6} className={field} />
                        </div>
                        <Button type="submit" size="lg" disabled={status === "sending"} className="self-start">
                            {status === "sending" ? "Sending..." : "Send message"}
                        </Button>
                        <div role="status">
                            {status === "sent" && <p className="text-lg font-semibold text-hour">Message sent. We&apos;ll reply by email.</p>}
                            {typeof status === "object" && <p className="text-lg font-semibold text-red-700">{status.error}</p>}
                        </div>
                    </form>

                    <dl className="flex flex-col gap-10">
                        <div>
                            <dt className="text-2xl font-semibold">Anything at all</dt>
                            <dd className="mt-2"><a href={`mailto:${BRAND.email.hello}`} className="inline-flex min-h-11 items-center text-lg underline underline-offset-4">{BRAND.email.hello}</a></dd>
                        </div>
                        <div>
                            <dt className="text-2xl font-semibold">Help with your account</dt>
                            <dd className="mt-2"><a href={`mailto:${BRAND.email.support}`} className="inline-flex min-h-11 items-center text-lg underline underline-offset-4">{BRAND.email.support}</a></dd>
                        </div>
                        <div className="rounded-3xl bg-[#DCE6F8] p-7">
                            <dt className="text-xl font-semibold">If you&apos;re in danger or thinking of hurting yourself</dt>
                            <dd className="mt-2 leading-relaxed text-night/85">Please don&apos;t wait for our reply. Call your local emergency number, or find a helpline at <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">findahelpline.com</a>.</dd>
                        </div>
                    </dl>
                </div>
            </Block>
        </PublicPage>
    )
}
