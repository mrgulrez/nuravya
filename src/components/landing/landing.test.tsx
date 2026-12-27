import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { PlanCards } from "@/components/site/plan-cards"
import { PLANS } from "@/lib/site.config"
import { CharacterCarousel } from "./interactive/character-carousel"
import { CharacterStudio } from "./interactive/character-studio"
import { ForgetDemo } from "./interactive/forget-demo"
import { MomentPicker } from "./interactive/moment-picker"
import { NotifyForm } from "./interactive/notify-form"
import { createAdaptiveRatio } from "./three/adaptive-ratio"

afterEach(() => vi.unstubAllGlobals())

describe("landing page", () => {
    it("answers the same message differently for each character", () => {
        render(<CharacterCarousel />)
        fireEvent.click(screen.getByRole("button", { name: /Sage/ }))
        expect(screen.getByRole("button", { name: /Sage/ })).toHaveAttribute("aria-pressed", "true")
        expect(screen.getByText(/If a friend told you this/)).toBeInTheDocument()
    })

    it("introduces the character the visitor builds", () => {
        vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} })
        render(<CharacterStudio />)
        fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Zoya" } })
        fireEvent.click(screen.getByRole("button", { name: "Direct" }))
        expect(screen.getByText(/Hi, I'm Zoya\. One thing at a time/)).toBeInTheDocument()
        fireEvent.change(screen.getByLabelText("Name"), { target: { value: "  " } })
        expect(screen.getByText(/Hi, I'm whoever you need/)).toBeInTheDocument()
    })

    it("only confirms the wearable sign-up when the server accepts it", async () => {
        const fetchMock = vi.fn().mockResolvedValueOnce({ ok: false }).mockResolvedValueOnce({ ok: true })
        vi.stubGlobal("fetch", fetchMock)
        render(<NotifyForm />)
        fireEvent.change(screen.getByLabelText("Hear about it first"), { target: { value: "a@example.com" } })
        fireEvent.click(screen.getByRole("button", { name: "Notify me" }))
        expect(await screen.findByText(/couldn't save your email/)).toBeInTheDocument()
        fireEvent.click(screen.getByRole("button", { name: "Notify me" }))
        expect(await screen.findByText(/You're on the list/)).toBeInTheDocument()
        expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({ email: "a@example.com", website: "", source: "Wearable" })
    })

    it("sends paid plans to the page that has checkout", () => {
        for (const plan of PLANS.filter((plan) => plan.price > 0)) expect(plan.cta.href).toBe("/pricing")
    })

    it("forgets one memory, keeps the rest, and can restore them", async () => {
        render(<ForgetDemo />)
        fireEvent.click(screen.getByRole("button", { name: /Forget: .*Mochi/ }))
        await waitFor(() => expect(screen.queryByRole("button", { name: /Mochi/ })).not.toBeInTheDocument())
        expect(screen.getAllByRole("button", { name: /^Forget:/ })).toHaveLength(2)
        expect(screen.getByRole("heading", { name: "Example memories" })).toHaveFocus()
        fireEvent.click(screen.getByRole("button", { name: "Restore the example" }))
        expect(screen.getAllByRole("button", { name: /^Forget:/ })).toHaveLength(3)
    })

    it("moves between situations with the arrow keys", () => {
        render(<MomentPicker />)
        fireEvent.keyDown(screen.getByRole("tab", { name: "Working late" }), { key: "ArrowLeft" })
        expect(screen.getByRole("tab", { name: "Home, still at work" })).toHaveFocus()
        expect(screen.getByRole("tabpanel", { name: "Home, still at work" })).toHaveTextContent("still in that meeting")
    })

    it("keeps full resolution when a device is capped at 30fps", () => {
        const quality = createAdaptiveRatio(1.25, () => {})
        for (let i = 0; i < 300; i++) quality.sample(1 / 30)
        expect(quality.ratio).toBe(1.25)
    })

    it("lowers resolution until a slow device is smooth", () => {
        const quality = createAdaptiveRatio(1.25, () => {})
        for (let i = 0; i < 300; i++) quality.sample(0.03 * (quality.ratio / 1.25) ** 2)
        expect(quality.ratio).toBeLessThan(1.25)
        expect(0.03 * (quality.ratio / 1.25) ** 2).toBeLessThan(0.0205)
    })

    it("shows what each plan costs and includes", () => {
        render(<PlanCards current="core" action={(plan) => <button>{plan.cta.label}</button>} />)
        const core = screen.getByRole("article", { name: /Core/ })
        expect(core).toHaveTextContent("₹2,400")
        expect(core).toHaveTextContent("2,000")
        expect(core).toHaveTextContent("5 hours")
        expect(core).toHaveTextContent("Your plan")
        for (const { voiceMinutes, talkTime } of PLANS.filter((plan) => plan.voiceMinutes)) {
            const [hours, minutes = 0] = talkTime.match(/\d+/g)!.map(Number)
            expect(hours * 60 + minutes).toBe(voiceMinutes)
        }
    })
})
