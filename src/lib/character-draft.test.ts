import { beforeEach, describe, expect, it } from "vitest"
import { STUDIO, VOICES } from "@/components/landing/content"
import { hasCharacterDraft, saveCharacterDraft, saveCompanionDraft, saveStarter, takeCharacterDraft, takeStarter } from "./character-draft"
import { COMPANIONS } from "./companions"
import { isPublicPage } from "./site-routes"

beforeEach(() => sessionStorage.clear())

describe("character draft", () => {
    it("carries every studio personality into the app, once", () => {
        for (const { id } of STUDIO.temperaments) {
            saveCharacterDraft({ name: " Zoya ", temperament: id, previewSrc: "/a.mp3" })
            expect(takeCharacterDraft()).toMatchObject({ name: "Zoya", previewSrc: "/a.mp3", system_prompt: expect.stringMatching(/.{20}/) })
            expect(hasCharacterDraft()).toBe(false)
        }
    })

    it("ignores drafts it cannot read", () => {
        sessionStorage.setItem("nuravya:character-draft", "{broken")
        expect(takeCharacterDraft()).toBeNull()
    })
})

describe("public pages", () => {
    it("are told apart from product screens", () => {
        expect(["/", "/pricing", "/not-a-page"].every(isPublicPage)).toBe(true)
        expect(["/goals", "/settings", "/admin/users"].some(isPublicPage)).toBe(false)
    })
})

describe("ready-made companions", () => {
    it("fill the create form with a usable character", () => {
        for (const companion of COMPANIONS) {
            const { name, manner, prompt, voice } = companion
            saveCompanionDraft(companion)
            expect(takeCharacterDraft()).toEqual({ name, description: manner, system_prompt: prompt, previewSrc: voice.src })
            expect(VOICES.some(({ src }) => src === voice.src)).toBe(true)
        }
    })

    it("hands over a conversation starter once", () => {
        saveStarter("Quiz me.")
        expect(takeStarter()).toBe("Quiz me.")
        expect(takeStarter()).toBe("")
    })
})
