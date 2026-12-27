"use client"

import { X } from "lucide-react"
import { useEffect, useId, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type SidePanelProps = {
    open: boolean
    onClose: () => void
    title: string
    description?: string
    side?: "left" | "right"
    children: ReactNode
}

/** A drawer built on the browser's own dialog, so focus stays inside and Escape closes it. */
export function SidePanel({ open, onClose, title, description, side = "right", children }: SidePanelProps) {
    const dialog = useRef<HTMLDialogElement>(null)
    const titleId = useId()

    useEffect(() => {
        const element = dialog.current
        if (open && !element?.open) element?.showModal()
        if (!open && element?.open) element.close()
    }, [open])

    return (
        <dialog
            ref={dialog}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
            className={cn(
                "fixed inset-y-0 m-0 h-dvh max-h-none w-[min(25rem,calc(100vw-2.5rem))] max-w-none bg-white p-0 text-night shadow-2xl transition-transform duration-300 ease-out backdrop:bg-abyss/50 motion-reduce:transition-none",
                side === "right" ? "left-auto right-0 starting:open:translate-x-full" : "left-0 right-auto starting:open:-translate-x-full",
            )}
        >
            {open && (
                <div className="flex h-full flex-col pb-safe pt-safe">
                    <div className="flex shrink-0 items-start justify-between gap-4 py-4 pl-6 pr-3">
                        <div className="pt-1.5">
                            <h2 id={titleId} className="font-heading text-xl font-semibold">{title}</h2>
                            {description && <p className="mt-1 text-[0.9375rem] leading-snug text-stone-600">{description}</p>}
                        </div>
                        <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-day hover:text-night"><X size={20} aria-hidden="true" /></button>
                    </div>
                    {children}
                </div>
            )}
        </dialog>
    )
}
