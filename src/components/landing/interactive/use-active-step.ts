"use client"

import { useEffect, useRef, useState } from "react"

/** Index of the `[data-step]` child crossing the middle of the screen. */
export function useActiveStep<T extends HTMLElement>() {
    const containerRef = useRef<T>(null)
    const [active, setActive] = useState(0)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
            }),
            { rootMargin: "-50% 0px -50% 0px" },
        )
        containerRef.current?.querySelectorAll("[data-step]").forEach((step) => observer.observe(step))
        return () => observer.disconnect()
    }, [])

    return { containerRef, active }
}
