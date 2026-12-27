"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, Pencil, Zap, Sparkles } from "lucide-react";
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
    description: "Your warm, genuine AI companion. Always here for you.",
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
    isUncapped: boolean;
    onToggleUncapped: (v: boolean) => void;
}

export function CharacterPanel({
    isOpen,
    onClose,
    selectedCharacter,
    onSelectCharacter,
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
                is_uncapped: form.is_uncapped,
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

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await apiDelete(`/api/characters/${id}`);
            setCharacters(prev => prev.filter(c => c.id !== id));
            if (selectedCharacter.id === id) onSelectCharacter(NURAVYA_DEFAULT);
        } catch (e) {
            console.error("Delete failed", e);
            alert("This character was not deleted. Please try again.");
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[150] bg-black/30 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed right-0 top-0 bottom-0 z-[160] w-[340px] bg-white shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-5 py-4 pt-safe border-b border-stone-100 bg-white">
                            <div className="py-1">
                                <h2 className="font-bold text-stone-900 text-lg">Characters</h2>
                                <p className="text-xs text-stone-500">Choose your AI companion</p>
                            </div>
                            <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-stone-100 transition-colors text-stone-500">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Uncapped toggle */}
                        <div className="px-5 py-3 border-b border-stone-100 bg-stone-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className={`p-1.5 rounded-lg ${isUncapped ? "bg-hour" : "bg-stone-200"}`}>
                                        <Zap size={14} className={isUncapped ? "text-white" : "text-stone-500"} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-stone-800">Uncapped Mode</p>
                                        <p className="text-[10px] text-stone-500">Uses unrestricted open-source LLM</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => onToggleUncapped(!isUncapped)}
                                    className={`relative w-11 h-6 rounded-full transition-colors ${isUncapped ? "bg-hour" : "bg-stone-300"}`}
                                >
                                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${isUncapped ? "left-6" : "left-1"}`} />
                                </button>
                            </div>
                        </div>

                        {/* Character list */}
                        <div className="flex-1 overflow-y-auto py-2">
                            {/* Default Nuravya */}
                            <CharacterRow
                                character={NURAVYA_DEFAULT}
                                isSelected={selectedCharacter.id === "__nuravya__"}
                                onSelect={() => onSelectCharacter(NURAVYA_DEFAULT)}
                                isDefault
                            />
                            {characters.map(c => (
                                <CharacterRow
                                    key={c.id}
                                    character={c}
                                    isSelected={selectedCharacter.id === c.id}
                                    onSelect={() => onSelectCharacter(c)}
                                    onEdit={() => handleEdit(c)}
                                    onDelete={(e) => handleDelete(c.id, e)}
                                />
                            ))}
                        </div>

                        {/* Create button */}
                        <div className="border-t border-stone-100 p-4">
                            {!showCreate ? (
                                <button
                                    onClick={() => setShowCreate(true)}
                                    className="w-full overflow-hidden flex items-center justify-center gap-2 py-3 rounded-[0.8rem] bg-stone-950 bg-[length:0%_100%] bg-no-repeat [background-image:linear-gradient(#2C4A92,#2C4A92)] text-white font-semibold text-sm shadow-md transition-[background-size] duration-300 hover:bg-[length:100%_100%]"
                                >
                                    <Plus size={16} />
                                    Create a character
                                </button>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-sm font-semibold text-stone-700">{editing ? "Edit character" : "New character"}</p>
                                        <button onClick={closeForm} className="min-h-11 px-2 text-sm font-semibold text-stone-600 hover:text-stone-900">Cancel</button>
                                    </div>
                                    <input
                                        className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                                        placeholder="Name"
                                        value={form.name}
                                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    />
                                    <input
                                        className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                                        placeholder="Short description (optional)"
                                        value={form.description}
                                        onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                                    />
                                    <textarea
                                        className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 resize-none"
                                        placeholder="How should they talk to you? For example: patient, asks one question at a time, never lectures."
                                        rows={4}
                                        value={form.system_prompt}
                                        onChange={e => setForm(f => ({ ...f, system_prompt: e.target.value }))}
                                    />
                                    <div className="space-y-1">
                                        <label className="text-sm font-semibold text-stone-700">Voice</label>
                                        <select
                                            className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none bg-stone-50"
                                            value={form.voice_id}
                                            onChange={e => setForm(f => ({ ...f, voice_id: e.target.value }))}
                                        >
                                            {form.voice_id && !voices.some(v => v.voice_id === form.voice_id) && <option value={form.voice_id}>Current voice</option>}
                                            {voices.map(v => (
                                                <option key={v.voice_id} value={v.voice_id}>
                                                    {v.name} ({v.gender || "neutral"})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className={`relative w-9 h-5 rounded-full transition-colors ${form.is_uncapped ? "bg-hour" : "bg-stone-300"}`} onClick={() => setForm(f => ({ ...f, is_uncapped: !f.is_uncapped }))}>
                                            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${form.is_uncapped ? "left-4" : "left-0.5"}`} />
                                        </div>
                                        <span className="text-xs text-stone-600 font-medium">Enable Uncapped mode for this character</span>
                                    </label>
                                    {createError && <p role="alert" className="text-sm font-medium text-red-700">{createError}</p>}
                                    <button
                                        onClick={handleCreate}
                                        disabled={loading || !form.name.trim() || !form.system_prompt.trim()}
                                        className="w-full py-2.5 rounded-lg bg-night text-white font-semibold text-sm disabled:opacity-50 hover:bg-hour transition-colors"
                                    >
                                        {loading ? "Saving..." : editing ? "Save changes" : "Save character"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function CharacterRow({
    character,
    isSelected,
    onSelect,
    onEdit,
    onDelete,
    isDefault,
}: {
    character: Character;
    isSelected: boolean;
    onSelect: () => void;
    onEdit?: () => void;
    onDelete?: (e: React.MouseEvent) => void;
    isDefault?: boolean;
}) {
    return (
        <div className={`flex items-center pr-2 transition-colors ${isSelected ? "bg-[#DCE6F8]" : "hover:bg-stone-50"}`}>
            <button type="button" onClick={onSelect} aria-pressed={isSelected} className="flex min-h-16 min-w-0 flex-1 items-center gap-3 py-3 pl-4 text-left">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-full font-semibold ${isSelected ? "bg-night text-white" : "bg-stone-100 text-night"}`}>
                    {isDefault ? <Sparkles size={18} aria-hidden="true" /> : <span aria-hidden="true">{character.name.charAt(0).toUpperCase()}</span>}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                        <span className="truncate text-sm font-semibold text-night">{character.name}</span>
                        {character.is_uncapped && <span className="rounded bg-peach px-1.5 py-0.5 text-xs font-semibold text-night">Uncapped</span>}
                    </span>
                    {character.description && <span className="block truncate text-sm text-stone-600">{character.description}</span>}
                </span>
            </button>
            {onEdit && (
                <button type="button" onClick={onEdit} aria-label={`Edit ${character.name}`} className="grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-white hover:text-night"><Pencil size={15} aria-hidden="true" /></button>
            )}
            {onDelete && (
                <button type="button" onClick={onDelete} aria-label={`Delete ${character.name}`} className="grid size-11 shrink-0 place-items-center rounded-full text-stone-600 hover:bg-red-100 hover:text-red-700"><Trash2 size={15} aria-hidden="true" /></button>
            )}
        </div>
    );
}
