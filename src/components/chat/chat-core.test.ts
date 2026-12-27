import { describe, expect, it } from "vitest"
import { linkHelplines, problemFor, timeLabel } from "./chat-core"

describe("chat helpers", () => {
    const now = new Date(2026, 11, 27, 18, 0)
    const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute).toISOString()

    it("labels the first message, a new day and a long gap only", () => {
        expect(timeLabel(at(27, 14), undefined, now)).toMatch(/^Today, /)
        expect(timeLabel(at(26, 14), undefined, now)).toMatch(/^Yesterday, /)
        expect(timeLabel(at(20, 14), undefined, now)).toMatch(/^20 December, /)
        expect(timeLabel(at(27, 14, 5), at(27, 14), now)).toBeNull()
        expect(timeLabel(at(27, 16), at(27, 14), now)).toMatch(/^Today, /)
        expect(timeLabel(at(27, 0, 5), at(26, 23, 55), now)).toMatch(/^Today, /)
        expect(timeLabel(null, undefined, now)).toBeNull()
    })

    it("makes the server's helplines tappable and leaves other text alone", () => {
        const crisis = "- **India:** Tele-MANAS 14416 (24/7), emergency 112\n- **US & Canada:** call or text 988\n- **UK & Ireland:** Samaritans 116 123\n- **Elsewhere:** findahelpline.com\n"
        const linked = linkHelplines(crisis)
        for (const link of ["(tel:14416)", "(tel:112)", "(tel:988)", "(tel:116123)", "(https://findahelpline.com)"]) expect(linked).toContain(link)
        expect(linkHelplines("Room 112 is free")).toBe("Room 112 is free")
    })

    it("explains why a message was not sent", () => {
        expect([429, 401, 500].map(problemFor)).toEqual(["limit", "signed-out", "failed"])
    })
})
