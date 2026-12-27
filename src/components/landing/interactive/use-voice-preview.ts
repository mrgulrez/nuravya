"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { VoiceSample } from "../content"

type AudioGraph = { audio: HTMLAudioElement; context: AudioContext; analyser: AnalyserNode; samples: Uint8Array<ArrayBuffer> }

function createGraph(): AudioGraph {
    const audio = new Audio()
    const context = new AudioContext()
    const analyser = context.createAnalyser()
    analyser.fftSize = 512
    context.createMediaElementSource(audio).connect(analyser)
    analyser.connect(context.destination)
    return { audio, context, analyser, samples: new Uint8Array(analyser.fftSize) }
}

/** Stops whichever preview is playing, so two parts of the page never talk at once. */
let stopCurrent: (() => void) | null = null

/** Plays one sample at a time and exposes its live loudness (0 to 1). */
export function useVoicePreview() {
    const graph = useRef<AudioGraph | null>(null)
    const request = useRef(0)
    const stopRef = useRef<(() => void) | null>(null)
    const [playingId, setPlayingId] = useState<string | null>(null)
    const [failed, setFailed] = useState(false)

    useEffect(() => () => {
        if (stopCurrent === stopRef.current) stopCurrent = null
        graph.current?.audio.pause()
        void graph.current?.context.close()
        graph.current = null
    }, [])

    const toggle = useCallback(async (voice: VoiceSample) => {
        const id = ++request.current
        setFailed(false)
        if (playingId === voice.id) {
            graph.current?.audio.pause()
            setPlayingId(null)
            return
        }
        try {
            // Browsers only allow audio after a click, so the graph is built here.
            graph.current ??= createGraph()
            const { audio, context } = graph.current
            audio.onended = () => setPlayingId(null)
            const stop = () => { audio.pause(); setPlayingId(null) }
            if (stopCurrent !== stopRef.current) stopCurrent?.()
            stopCurrent = stopRef.current = stop
            audio.src = voice.src
            setPlayingId(voice.id)
            await context.resume()
            await audio.play()
        } catch {
            // A newer click interrupts play(); only report the latest request.
            if (id !== request.current) return
            setPlayingId(null)
            setFailed(true)
        }
    }, [playingId])

    const readLevel = useCallback(() => {
        const current = graph.current
        if (!current || current.audio.paused) return 0
        current.analyser.getByteTimeDomainData(current.samples)
        let sum = 0
        for (const value of current.samples) sum += ((value - 128) / 128) ** 2
        return Math.min(1, Math.sqrt(sum / current.samples.length) * 4)
    }, [])

    return { playingId, failed, toggle, readLevel }
}
