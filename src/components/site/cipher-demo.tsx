"use client"

import { useEffect, useRef, useState } from "react"

const START = "I haven't told anyone, but I think I want to quit."
/** START, encrypted once with a key that was thrown away. Shown until the browser makes its own. */
const FIRST = "v1:H5Ywr3UHZXOIaWHzZJkXNuzoo76OFpUsSu1F7LCCOxjHBawl4Lv7MgzBG+qKg6bBc2TTMSi0l4KWUXjf1jmvQnjf9hhmq4uqeXNjmbKQ"

/** The same cipher and layout as the backend's services/encryption.py: "v1:" then base64 of nonce and text. */
async function seal(text: string, key: CryptoKey): Promise<string> {
    const nonce = crypto.getRandomValues(new Uint8Array(12))
    const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, new TextEncoder().encode(text)))
    return `v1:${btoa(String.fromCharCode(...nonce, ...sealed))}`
}

export function CipherDemo() {
    const [text, setText] = useState(START)
    const [stored, setStored] = useState(FIRST)
    const key = useRef<Promise<CryptoKey> | null>(null)

    useEffect(() => {
        if (!globalThis.crypto?.subtle) return // Only offered on secure pages
        let current = true
        key.current ??= crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt"])
        key.current.then((made) => (text ? seal(text, made) : "")).then((value) => { if (current) setStored(value) }).catch(() => {})
        return () => { current = false }
    }, [text])

    return (
        <div>
            <div className="grid gap-5 lg:grid-cols-2">
                <div className="flex flex-col rounded-[2rem] bg-white p-7 text-night md:p-10">
                    <label htmlFor="secret" className="text-lg font-semibold">What you say</label>
                    <textarea id="secret" value={text} onChange={(event) => setText(event.target.value)} maxLength={140} rows={4} autoComplete="off" className="landing-display mt-4 w-full flex-1 resize-none rounded-xl border-0 bg-transparent p-0 text-2xl leading-[1.2] md:text-4xl md:leading-[1.15]" />
                    <p className="mt-4 text-night/75">Go on, change it. It never leaves this page.</p>
                </div>
                <div className="flex flex-col rounded-[2rem] border border-white/25 p-7 md:p-10">
                    <h2 className="text-lg font-semibold">What the database keeps</h2>
                    <p data-stored className="mt-4 min-h-40 flex-1 break-all font-mono text-lg leading-relaxed text-glow md:text-xl">{stored}</p>
                    <p className="mt-4 text-white/80">AES-256, scrambled differently every time.</p>
                </div>
            </div>
            <p className="mt-5 max-w-[80ch] text-white/80">This demonstration runs in your browser with a throwaway key. Nuravya uses the same method on its servers, before a message is stored.</p>
        </div>
    )
}
