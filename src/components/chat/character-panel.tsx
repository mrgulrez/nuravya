"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SidePanel } from "@/components/ui/side-panel";
import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api";
import { takeCharacterDraft } from "@/lib/character-draft";

export type Character = {
    id: string;
    name: string;
    description?: string;
    system_prompt: string;
    voice_id?: string;
    is_uncapped: boolean;
    is_public: boolean;
    created_at: string;
    user_id: string;
};

const EMPTY_FORM = { name: "", description: "", system_prompt: "", voice_id: "", is_uncapped: false };

export const NURAVYA_DEFAULT: Character = {
    id: "__nuravya__",
    name: "Nuravya",
    description: "AI companion",
    system_prompt: "",
    voice_id: undefined,
    is_uncapped: false,
    is_public: true,
    created_at: "",
    user_id: "",
};

interface CharacterPanelProps {
    isOpen: boolean;
    onClose: () => void;
    selectedCharacter: Character;
    onSelectCharacter: (c: Character) => void;
    /** Uncapped replies come with Pro; the server refuses them on other plans. */
    canUncap: boolean;
    isUncapped: boolean;
    onToggleUncapped: (v: boolean) => void;
}

export function CharacterPanel({
    isOpen,
    onClose,
    selectedCharacter,
    onSelectCharacter,
    canUncap,
    isUncapped,
    onToggleUncapped,
}: CharacterPanelProps) {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [voices, setVoices] = useState<any[]>([]);
    const [showCreate, setShowCreate] = useState(false);
    const [createError, setCreateError] = useState("");
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [editing, setEditing] = useState<string | null>(null);
    const [confirming, setConfirming] = useState<string | null>(null);
    const [listError, setListError] = useState("");

    const fetchCharacters = useCallback(async () => {
        try {
            const data = await apiGet<Character[]>("/api/characters");
            setCharacters(data);
        } catch (e) {
            console.warn("Could not fetch characters", e);
        }
    }, []);

    const fetchVoices = useCallback(async () => {
        try {
            const data = await apiGet<any[]>("/api/voice-settings/voices/presets");
            setVoices(data);
            // A character designed on the landing page arrives ready to save
            const draft = takeCharacterDraft();
            if (draft) {
                const { previewSrc, ...details } = draft;
                const voice = data.find(v => v.preview_url === previewSrc) ?? data[0];
                setForm(f => ({ ...f, ...details, voice_id: voice?.voice_id ?? "" }));
                setShowCreate(true);
                return;
            }
            if (data.length > 0) setForm(f => f.voice_id ? f : ({ ...f, voice_id: data[0].voice_id }));
        } catch (e) {
            console.warn("Could not fetch voices", e);
        }
    }, []);

    useEffect(() => {
        if (isOpen) {
            setConfirming(null);
            setListError("");
            void fetchCharacters();
            void fetchVoices();
        }
    }, [isOpen, fetchCharacters, fetchVoices]);

    const closeForm = () => {
        setForm({ ...EMPTY_FORM, voice_id: voices[0]?.voice_id ?? "" });
        setEditing(null);
        setCreateError("");
        setShowCreate(false);
    };

    const handleEdit = (character: Character) => {
        setForm({
            name: character.name,
            description: character.description ?? "",
            system_prompt: character.system_prompt,
            voice_id: character.voice_id ?? "",
            is_uncapped: character.is_uncapped,
        });
        setEditing(character.id);
        setCreateError("");
        setShowCreate(true);
    };

    const handleCreate = async () => {
        if (!form.name.trim() || !form.system_prompt.trim()) return;
        setLoading(true);
        setCreateError("");
        try {
            const details = {
                name: form.name,
                description: form.description,
                system_prompt: form.system_prompt,
                voice_id: form.voice_id || undefined,
                is_uncapped: canUncap && form.is_uncapped,
            };
            const saved = editing
                ? await apiPut<Character>(`/api/characters/${editing}`, details)
                : await apiPost<Character>("/api/characters", { ...details, is_public: false });
            closeForm();
            await fetchCharacters();
            // They made this character to talk to it, so go straight there
            onSelectCharacter(saved);
        } catch (e) {
            console.error("Create character failed", e);
            setCreateError("That character wasn't saved. Check your connection and try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        setListError("");
        // The first press asks; the second one deletes
        if (confirming !== id) return setConfirming(id);
        setConfirming(null);
        try {
            await apiDelete(`/api/characters/${id}`);
            setCharacters(prev => prev.filter(c => c.id !== id));
            if (selectedCharacter.id === id) onSelectCharacter(NURAVYA_DEFAULT);
        } catch (e) {
            console.error("Delete failed", e);
            setListError("That character wasn't deleted. Try again.");
        }
    };

    const field = "mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 text-base font-normal placeholder:text-stone-500 focus:border-hour focus:outline-none focus:ring-2 focus:ring-hour/25";

    return (
        <SidePanel open={isOpen} onClose={onClose} title={showCreate ? (editing ? "Edit character" : "New character") : "Who do you want to talk to?"}>
            {showCreate ? (
                <form onSubmit={(event) => { event.preventDefault(); void handleCreate(); }} className="flex min-h-0 flex-1 flex-col">
                    <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 pb-6 pt-1">
                        <label className="block font-semibold">Name
                            <input className={`${field} h-12`} placeholder="Name" maxLength={100} required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                        </label>
                        <label className="block font-semibold">In a few words
                            <input className={`${field} h-12`} placeholder="Calm, a little funny" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                        </label>
                        <label className="block font-semibold">How should they talk to you?
                            <textarea className={`${field} resize-none py-3 leading-relaxed`} rows={5} required placeholder="Patient. Asks one question at a time and never lectures." value={form.system_prompt} onChange={e => setForm(f => ({ ...f, system_prompt: e.target.value }))} />
                        </label>
                        <label className="block font-semibold">Voice for calls
                            <select className={`${field} h-12`} value={form.voice_id} onChange={e => setForm(f => ({ ...f, voice_id: e.target.value }))}>
                                {form.voice_id && !voices.some(v => v.voice_id === form.voice_id) && <option value={form.voice_id}>Current voice</option>}
                                {voices.map(v => <option key={v.voice_id} value={v.voice_id}>{v.name} ({v.gender || "neutral"})</option>)}
                            </select>
                        </label>
                        {canUncap && <Toggle label="Uncapped replies" description="Uses a different AI model with fewer content limits." checked={form.is_uncapped} onChange={value => setForm(f => ({ ...f, is_uncapped: value }))} />}
                    </div>
                    <div className="shrink-0 border-t border-night/10 px-6 py-4">
                        {createError && <p role="alert" className="mb-3 text-red-700">{createError}</p>}
                        <div className="flex gap-2">
                            <Button type="submit" className="flex-1" disabled={loading || !form.name.trim() || !form.system_prompt.trim()}>{loading ? "Saving" : editing ? "Save changes" : "Save character"}</Button>
                            <Button type="button" variant="ghost" onClick={closeForm}>Cancel</Button>
                        </div>
                    </div>
                </form>
            ) : (
                <>
                    <div className="min-h-0 flex-1 overflow-y-auto pb-4">
                        <CharacterRow character={NURAVYA_DEFAULT} isSelected={selectedCharacter.id === NURAVYA_DEFAULT.id} onSelect={() => onSelectCharacter(NURAVYA_DEFAULT)} isDefault />
                        {characters.map(c => (
                            <CharacterRow key={c.id} character={c} isSelected={selectedCharacter.id === c.id} isConfirming={confirming === c.id} onSelect={() => onSelectCharacter(c)} onEdit={() => handleEdit(c)} onDelete={() => void handleDelete(c.id)} onKeep={() => setConfirming(null)} />
                        ))}
                        {listError && <p role="alert" className="px-6 pt-3 text-red-700">{listError}</p>}
                    </div>
                    <div className="shrink-0 border-t border-night/10 px-6 py-4">
                        {canUncap && <div className="mb-4"><Toggle label="Uncapped replies" description="Uses a different AI model with fewer content limits." checked={isUncapped} onChange={onToggleUncapped} /></div>}
                        <Button className="w-full" onClick={() => setShowCreate(true)}><Plus size={18} className="mr-2" aria-hidden="true" />Create a character</Button>
                    </div>
                </>
            )}
        </SidePanel>
    );
}

function Toggle({ label, description, checked, onChange }: { label: string; description: string; checked: boolean; onChange: (value: boolean) => void }) {
    return (
        <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex min-h-11 w-full items-center justify-between gap-4 text-left">
            <span><span className="block font-semibold">{label}</span><span className="block text-[0.9375rem] leading-snug text-stone-600">{description}</span></span>
            <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-hour" : "bg-stone-400"}`}><span className={`absolute left-1 top-1 size-5 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : ""}`} /></span>
        </button>
    );
}

type CharacterRowProps = {
    character: Character;
    isSelected: boolean;
    isDefault?: boolean;
    isConfirming?: boolean;
    onSelect: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onKeep?: () => void;
};

export function CompanionMark({ character, className }: { character: Character; className?: string }) {
    const isDefault = character.id === NURAVYA_DEFAULT.id;
    return (
        <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full bg-peach font-semibold text-night ${className ?? ""}`}>
            {isDefault ? <Image src="/images/NuravyaLogo.svg" alt="" width={20} height={20} /> : character.name.charAt(0).toUpperCase()}
        </span>
    );
}

function CharacterRow({ character, isSelected, isDefault, isConfirming, onSelect, onEdit, onDelete, onKeep }: CharacterRowProps) {
    if (isConfirming) {
        return (
            <div role="group" aria-label={`Delete ${character.name}?`} className="flex min-h-16 flex-wrap items-center justify-between gap-2 bg-red-50 py-2 pl-6 pr-4">
                <span className="font-semibold">Delete {character.name}?</span>
                <span className="flex gap-1"><Button size="sm" variant="destructive" autoFocus onClick={onDelete}>Delete</Button><Button size="sm" variant="ghost" onClick={onKeep}>Keep</Button></span>
            </div>
        );
    }
    return (
        <div className={`flex items-center pr-3 transition-colors ${isSelected ? "bg-[#DCE6F8]" : "hover:bg-day"}`}>
            <button type="button" onClick={onSelect} aria-pressed={isSelected} className="flex min-h-16 min-w-0 flex-1 items-center gap-3 py-3 pl-6 text-left">
                <CompanionMark character={character} />
                <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{character.name}</span>
                    <span className="block truncate text-[0.9375rem] text-stone-600">{isDefault ? "The original companion" : character.description}</span>
                </span>
            </button>
            {onEdit && <button type="button" onClick={onEdit} aria-label={`Edit ${character.name}`} className="grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-white hover:text-night"><Pencil size={16} aria-hidden="true" /></button>}
            {onDelete && <button type="button" onClick={onDelete} aria-label={`Delete ${character.name}`} className="grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-red-100 hover:text-red-700"><Trash2 size={16} aria-hidden="true" /></button>}
        </div>
    );
}
