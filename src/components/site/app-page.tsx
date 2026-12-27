import { cn } from "@/lib/utils"

type AppPageProps = { title: string; description: string; action?: React.ReactNode; wide?: boolean; children: React.ReactNode }

/** Shared frame for signed-in pages, so each one starts the same way. */
export function AppPage({ title, description, action, wide = false, children }: AppPageProps) {
    return (
        <main className={cn("mx-auto w-full flex-1 px-5 pb-24 pt-6 text-night md:px-6 md:pt-12", wide ? "max-w-6xl" : "max-w-3xl")}>
            <header className="mb-10 flex flex-wrap items-end justify-between gap-5">
                <div>
                    <h1 className="font-heading text-4xl font-semibold md:text-5xl">{title}</h1>
                    <p className="mt-3 max-w-[52ch] leading-relaxed text-night/75">{description}</p>
                </div>
                {action}
            </header>
            {children}
        </main>
    )
}

export function Loading({ label }: { label: string }) {
    return <p role="status" className="py-20 text-center text-night/70 motion-safe:animate-pulse">{label}</p>
}

export function Notice({ children, onRetry }: { children: React.ReactNode; onRetry?: () => void }) {
    return (
        <div role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-red-50 px-5 py-4 text-red-800">
            <p>{children}</p>
            {onRetry && <button type="button" onClick={onRetry} className="min-h-11 font-semibold underline underline-offset-4">Try again</button>}
        </div>
    )
}

export function Empty({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
    return (
        <div className="rounded-3xl bg-white px-6 py-14 text-center md:py-20">
            <h2 className="font-heading text-2xl font-semibold">{title}</h2>
            <p className="mx-auto mt-3 max-w-[44ch] leading-relaxed text-night/75">{children}</p>
            {action && <div className="mt-7 flex justify-center">{action}</div>}
        </div>
    )
}
