import type { Companion } from "./companions"

/** Carries the character a visitor builds on the landing page into the app's create form. */
const KEY = "nuravya:character-draft"

const STARTER_KEY = "nuravya:starter"

/** Either a temperament from the studio, or a companion that brings its own words. */
export type CharacterDraft = { name: string; previewSrc: string } & ({ temperament: string } | { description: string; prompt: string })

const PERSONALITIES: Record<string, { description: string; prompt: string }> = {
    gentle: { description: "Gentle and patient", prompt: "You are gentle and patient. Listen first, reflect what you heard, and ask one soft question at a time. Never rush to give advice." },
    curious: { description: "Curious and thoughtful", prompt: "You are curious and thoughtful. Ask open questions that help the person notice something new, and offer an opinion only when asked." },
    playful: { description: "Playful and light", prompt: "You are playful and warm. Use light humour and find the odd detail in the day, and drop the jokes as soon as something is serious." },
    direct: { description: "Direct and focused", prompt: "You are direct and kind. Keep replies short, focus on one thing at a time, and end with a clear next step." },
}

export function saveCharacterDraft(draft: CharacterDraft) {
    try { sessionStorage.setItem(KEY, JSON.stringify(draft)) } catch { /* Storage can be blocked; the form just starts empty. */ }
}

/** Takes a ready-made companion to the chat, with something to say to them if there is one. */
export function saveCompanionDraft({ name, manner, prompt, voice }: Companion, starter?: string) {
    saveCharacterDraft({ name, previewSrc: voice.src, description: manner, prompt })
    if (starter) saveStarter(starter)
}

export function hasCharacterDraft(): boolean {
    try { return sessionStorage.getItem(KEY) !== null } catch { return false }
}

/** Reads the draft once, so reopening the form later starts clean. */
export function takeCharacterDraft() {
    try {
        const draft = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as CharacterDraft | null
        sessionStorage.removeItem(KEY)
        const personality = draft && ("temperament" in draft ? PERSONALITIES[draft.temperament] : { description: draft.description, prompt: draft.prompt })
        if (!draft || !personality) return null
        return { name: draft.name.trim().slice(0, 100), description: personality.description, system_prompt: personality.prompt, previewSrc: draft.previewSrc }
    } catch { return null }
}

/** Carries a conversation starter into the message box. The person still presses send. */
export function saveStarter(text: string) {
    try { sessionStorage.setItem(STARTER_KEY, text) } catch { /* They can type it instead. */ }
}

export function takeStarter(): string {
    try {
        const text = sessionStorage.getItem(STARTER_KEY) ?? ""
        sessionStorage.removeItem(STARTER_KEY)
        return text
    } catch { return "" }
}
