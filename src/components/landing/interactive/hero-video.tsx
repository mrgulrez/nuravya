"use client"

import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

/**
 * Silent footage behind the hero. The still image shows first, and stays for
 * people who asked for less motion or are saving data, until they press play.
 */
export function HeroVideo() {
    const ref = useRef<HTMLVideoElement>(null)
    const [playing, setPlaying] = useState(false)

    useEffect(() => {
        const video = ref.current
        if (!video) return
        const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
        if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        // A browser may refuse to start video by itself. The still image is then enough.
        video.play().catch(() => undefined)
    }, [])

    const toggle = () => {
        const video = ref.current
        if (!video) return
        if (video.paused) video.play().catch(() => undefined)
        else video.pause()
    }

    return (
        <>
            <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 h-[64%] bg-[url(/video/evening-call-phone.jpg)] bg-cover bg-[position:45%_0%] md:bg-[url(/video/evening-call.jpg)] md:bg-[position:80%_30%] lg:h-full">
                <video
                    ref={ref}
                    muted
                    loop
                    playsInline
                    preload="none"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    className="size-full object-cover object-[45%_0%] md:object-[80%_30%]"
                >
                    <source src="/video/evening-call.mp4" type="video/mp4" media="(min-width: 768px)" />
                    <source src="/video/evening-call-phone.mp4" type="video/mp4" />
                </video>
            </div>
            <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pause background video" : "Play background video"}
                className="absolute right-6 top-6 grid size-11 place-items-center rounded-full bg-abyss/60 text-white transition-colors hover:bg-abyss focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:top-24 lg:bottom-8 lg:top-auto"
            >
                {playing ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
            </button>
        </>
    )
}
