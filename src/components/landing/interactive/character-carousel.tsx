"use client"

import { type CSSProperties, useState } from "react"
import { findCompanion } from "@/lib/companions"
import { CHARACTERS, type Character } from "../content"
import { Conversation } from "../ui/conversation"
import { Waveform } from "../ui/waveform"

const items: readonly Character[] = CHARACTERS.items

/** Cards in a 3D arc. Each character answers the same message in its own way. */
export function CharacterCarousel() {
    const [selected, setSelected] = useState(1)
    const character = items[selected]

    return (
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div role="group" aria-label="Characters" className="character-space">
                {items.map((item, index) => (
                    <button
                        key={item.id}
                        type="button"
                        aria-pressed={index === selected}
                        onClick={() => setSelected(index)}
                        data-character={item.id}
                        style={{ "--offset": index - selected, "--distance": Math.abs(index - selected) } as CSSProperties}
                        className="character-card"
                    >
                        <span className="mb-auto pt-4"><Waveform levels={findCompanion(item.id)?.wave ?? []} /></span>
                        <span className="landing-display block text-4xl">{item.name}</span>
                        <span className="mt-2 block text-[1.0625rem] font-medium leading-snug">{item.trait}</span>
                    </button>
                ))}
            </div>
            <div aria-live="polite" className="lg:min-h-[19rem]">
                <p className="mb-5 text-lg leading-relaxed text-night/85">{character.about}</p>
                <Conversation
                    key={character.id}
                    className="moment-lines"
                    lines={[{ from: "you", text: CHARACTERS.message }, { from: "nuravya", text: character.reply }]}
                />
            </div>
        </div>
    )
}
