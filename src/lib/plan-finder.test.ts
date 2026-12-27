import { describe, expect, it } from "vitest"
import { planFor } from "@/components/site/plan-finder"

describe("planFor", () => {
    it("finds the smallest plan that covers a month", () => {
        expect(planFor(3, 0)?.id).toBe("free")
        expect(planFor(4, 0)?.id).toBe("core")
        expect(planFor(0, 1)?.id).toBe("core")
        expect(planFor(66, 10)?.id).toBe("core")
        expect(planFor(66, 11)?.id).toBe("pro")
        expect(planFor(166, 23)?.id).toBe("pro")
        expect(planFor(0, 24)).toBeNull()
    })
})
