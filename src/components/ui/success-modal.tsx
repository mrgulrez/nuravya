"use client"

import { X } from "lucide-react"
import { useEffect, useId, useRef } from "react"
import { Button } from "@/components/ui/button"

interface StatusModalProps {
    isOpen: boolean
    onClose: () => void
    title: string
    message: string
    variant?: "success" | "error"
    /** A next step. Closing the dialog never triggers it. */
    action?: { label: string; onClick: () => void }
}

export function StatusModal({ isOpen, onClose, title, message, variant = "success", action }: StatusModalProps) {
    const dialog = useRef<HTMLDialogElement>(null)
    const titleId = useId()

    useEffect(() => {
        const element = dialog.current
        if (isOpen && !element?.open) element?.showModal()
        if (!isOpen && element?.open) element.close()
    }, [isOpen])

    return (
        <dialog
            ref={dialog}
            role={variant === "error" ? "alertdialog" : undefined}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
            className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-3xl bg-white p-0 text-night shadow-2xl backdrop:bg-abyss/60"
        >
            {isOpen && (
                <div className="p-7">
                    <div className="flex items-start justify-between gap-4">
                        <h2 id={titleId} className="font-heading text-2xl font-semibold leading-tight">{title}</h2>
                        <button type="button" onClick={onClose} aria-label="Close" className="-mr-3 -mt-2 grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-day hover:text-night"><X size={20} aria-hidden="true" /></button>
                    </div>
                    <p className="mt-3 leading-relaxed text-stone-600">{message}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        {action && <Button onClick={action.onClick}>{action.label}</Button>}
                        <Button variant={action ? "ghost" : "default"} onClick={onClose}>{action ? "Not now" : "Close"}</Button>
                    </div>
                </div>
            )}
        </dialog>
    )
}
