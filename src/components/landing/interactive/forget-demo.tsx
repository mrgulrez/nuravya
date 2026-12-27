"use client"

import { useRef, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import { PRIVACY, type Memory } from "../content"

const initial: readonly Memory[] = PRIVACY.demoMemories

export function ForgetDemo() {
    const [memories, setMemories] = useState(initial)
    const [message, setMessage] = useState("")
    const headingRef = useRef<HTMLHeadingElement>(null)

    const forget = (memory: Memory) => {
        setMemories((current) => current.filter((item) => item.id !== memory.id))
        setMessage(`Forgotten: ${memory.text}`)
        // The pressed button is about to disappear, so give focus a stable home.
        headingRef.current?.focus()
    }
    const reset = () => {
        setMemories(initial)
        setMessage("Example restored")
        headingRef.current?.focus()
    }

    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-[21rem] rounded-[2rem] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(15,29,71,0.45)] md:p-9">
                <h3 ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-night outline-none">Example memories</h3>
                <ul className="mt-5">
                    <AnimatePresence initial={false}>
                        {memories.map((memory) => (
                            <motion.li
                                key={memory.id}
                                exit={{ opacity: 0, height: 0, rotateX: -75, z: -160 }}
                                style={{ transformPerspective: 700, transformOrigin: "50% 100%" }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden border-t border-hour/20"
                            >
                                <div className="flex items-center justify-between gap-4 py-3.5">
                                    <span className="text-[1.0625rem] leading-snug text-night">{memory.text}</span>
                                    <button
                                        type="button"
                                        onClick={() => forget(memory)}
                                        aria-label={`Forget: ${memory.text}`}
                                        className="min-h-11 shrink-0 rounded-full bg-day px-5 text-[0.9375rem] font-semibold text-night transition-colors hover:bg-night hover:text-white"
                                    >
                                        Forget
                                    </button>
                                </div>
                            </motion.li>
                        ))}
                    </AnimatePresence>
                </ul>
                {memories.length === 0 && <p className="mt-2 text-[1.0625rem] text-night/80">Nothing left to remember. It&apos;s gone because you said so.</p>}
                {memories.length < initial.length && (
                    <button type="button" onClick={reset} className="mt-3 min-h-11 font-medium text-hour underline underline-offset-4">
                        Restore the example
                    </button>
                )}
                <p role="status" className="sr-only">{message}</p>
            </div>
        </MotionConfig>
    )
}
