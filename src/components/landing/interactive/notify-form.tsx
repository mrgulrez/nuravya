"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { WEARABLE } from "../content"

type Status = "idle" | "sending" | "sent" | "failed"

export function NotifyForm({ onDark = false }: { onDark?: boolean }) {
    const id = useId()
    const [status, setStatus] = useState<Status>("idle")

    const submit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        setStatus("sending")
        try {
            const response = await fetch("/api/waitlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: form.get("email"), website: form.get("website"), source: "Wearable" }),
            })
            setStatus(response.ok ? "sent" : "failed")
        } catch {
            setStatus("failed")
        }
    }

    if (status === "sent") return <p role="status" className="text-lg font-semibold">{WEARABLE.form.sent}</p>

    return (
        <form onSubmit={submit} className="max-w-md">
            <label htmlFor={id} className="mb-2 block font-medium">{WEARABLE.form.label}</label>
            {/* Hidden from people; bots that fill it in are ignored by the API. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
            <div className="flex flex-col gap-3 sm:flex-row">
                <Input id={id} name="email" type="email" required autoComplete="email" className="rounded-full px-5 text-base text-night placeholder:text-stone-500" placeholder="you@example.com" />
                <Button type="submit" variant={onDark ? "white" : "default"} disabled={status === "sending"} className="shrink-0 rounded-full">
                    {status === "sending" ? "Sending" : WEARABLE.form.action}
                </Button>
            </div>
            <p role="status" className="mt-2 min-h-6 text-sm">{status === "failed" ? WEARABLE.form.failed : ""}</p>
        </form>
    )
}
