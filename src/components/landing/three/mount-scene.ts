type SceneHandle = { resize: (width: number, height: number) => void; dispose: () => void }
export type FrameInfo = { delta: number; reduced: boolean; stale: boolean }

type SceneOptions<T extends SceneHandle> = {
    /** Imported on demand, so three.js never blocks the first load. */
    load: (canvas: HTMLCanvasElement) => Promise<T>
    onFrame: (scene: T, frame: FrameInfo) => void
}

/**
 * Lifecycle shared by every 3D canvas: loads when nearby, runs only on screen,
 * follows its size, and frees the GPU on cleanup. If WebGL is unavailable the
 * canvas stays transparent and whatever is behind it remains the design.
 */
export function mountScene<T extends SceneHandle>(canvas: HTMLCanvasElement, { load, onFrame }: SceneOptions<T>) {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let scene: T | null = null
    let loading = false, stopped = false, visible = false, stale = true
    let request = 0, last = 0

    const tick = (now: number) => {
        request = requestAnimationFrame(tick)
        if (!scene) return
        onFrame(scene, { delta: Math.min((now - last) / 1000, 0.05), reduced: motion.matches, stale })
        last = now
        stale = false
        canvas.dataset.ready = "true"
    }
    const sync = () => {
        cancelAnimationFrame(request)
        if (!visible || !scene) return
        last = performance.now()
        request = requestAnimationFrame(tick)
    }
    const resize = () => {
        if (!canvas.clientWidth || !canvas.clientHeight) return
        scene?.resize(canvas.clientWidth, canvas.clientHeight)
        stale = true
    }
    const start = async () => {
        if (loading) return
        loading = true
        try {
            const loaded = await load(canvas)
            if (stopped) return loaded.dispose()
            scene = loaded
            resize()
            sync()
        } catch {
            // No WebGL. The fallback behind the canvas is already showing.
        }
    }

    const nearby = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) void start() }, { rootMargin: "60%" })
    const onScreen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    const size = new ResizeObserver(resize)
    nearby.observe(canvas)
    onScreen.observe(canvas)
    size.observe(canvas)

    return () => {
        stopped = true
        cancelAnimationFrame(request)
        nearby.disconnect()
        onScreen.disconnect()
        size.disconnect()
        scene?.dispose()
    }
}

/** Frame-rate independent easing amount. */
export const ease = (speed: number, delta: number) => 1 - Math.exp(-speed * delta)
