/** A voice drawn as bars. Decorative: the text beside it carries the meaning. */
export function Waveform({ levels }: { levels: readonly number[] }) {
    return (
        <span aria-hidden="true" className="flex h-24 items-center gap-1.5">
            {levels.map((level, index) => <span key={index} style={{ height: `${level}%` }} className="w-2 rounded-full bg-night" />)}
        </span>
    )
}
