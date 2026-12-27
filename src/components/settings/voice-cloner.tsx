"use client";

import { useState, useRef } from "react";
import { UploadCloud, Mic, Loader2, Wand2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api";
import { StatusModal } from "@/components/ui/success-modal";

interface VoiceClonerProps {
    hasAccess: boolean;
    onSuccess: () => void;
    onUpgradeClick: () => void;
}

export function VoiceCloner({ hasAccess, onSuccess, onUpgradeClick }: VoiceClonerProps) {
    const [file, setFile] = useState<File | null>(null);
    const [name, setName] = useState("");
    const [language, setLanguage] = useState("en");
    const [permitted, setPermitted] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [modalConfig, setModalConfig] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        variant: "success" | "error";
    }>({ isOpen: false, title: "", message: "", variant: "success" });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleClone = async () => {
        if (!hasAccess) {
            onUpgradeClick();
            return;
        }

        if (!file) {
            setModalConfig({
                isOpen: true,
                title: "No File Selected",
                message: "Please select an audio file to clone.",
                variant: "error",
            });
            return;
        }

        if (!name.trim()) {
            setModalConfig({
                isOpen: true,
                title: "Voice Name Required",
                message: "Please provide a name for your custom voice.",
                variant: "error",
            });
            return;
        }

        setIsUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("name", name.trim());
            formData.append("language", language);
            formData.append("has_permission", String(permitted));

            const res = await apiFetch("/api/voice-settings/voices/clone", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                const body = await res.json().catch(() => null);
                throw new Error(typeof body?.detail === "string" ? body.detail : "That clip didn't work. Try another one.");
            }

            setModalConfig({
                isOpen: true,
                title: "Your voice is ready",
                message: `"${name.trim()}" is now the voice you'll hear when you call Nuravya.`,
                variant: "success",
            });

            // Clear form
            setFile(null);
            setName("");
            setPermitted(false);
            if (fileInputRef.current) fileInputRef.current.value = "";

            onSuccess();
        } catch (err: any) {
            console.error(err);
            setModalConfig({
                isOpen: true,
                title: "Cloning Failed",
                message: err.message || "An error occurred while cloning your voice.",
                variant: "error",
            });
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                    <Wand2 size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900">Use your own voice</h3>
                    <p className="text-sm text-stone-500">Upload 10 to 60 seconds of one person speaking, with no music or background noise.</p>
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <label htmlFor="voice-name" className="block text-sm font-semibold text-stone-600 mb-1">Voice name</label>
                    <Input
                        id="voice-name"
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. My Custom Voice"
                        className="bg-stone-50 border-stone-200 rounded-xl"
                        disabled={!hasAccess || isUploading}
                    />
                </div>

                <div>
                    <label htmlFor="voice-language" className="block text-sm font-semibold text-stone-600 mb-1">Language spoken in the clip</label>
                    <select
                        id="voice-language"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        disabled={!hasAccess || isUploading}
                        className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-stone-900 disabled:opacity-60"
                    >
                        <option value="en">English</option>
                        <option value="hi">Hindi</option>
                    </select>
                </div>

                <div>
                    <p className="block text-sm font-semibold text-stone-600 mb-1">Audio clip (MP3 or WAV, up to 10 MB)</p>
                    <button
                        type="button"
                        disabled={!hasAccess || isUploading}
                        className={`w-full border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${file ? 'border-amber-400 bg-amber-50' : 'border-stone-200 hover:border-amber-200 bg-stone-50'}`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {file ? (
                            <div className="flex flex-col items-center gap-2">
                                <Mic size={24} className="text-amber-500" />
                                <span className="text-sm font-medium text-amber-800">{file.name}</span>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-stone-400">
                                <UploadCloud size={24} />
                                <span className="text-sm text-stone-500">Click to select an audio file</span>
                            </div>
                        )}
                    </button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".mp3,.wav,audio/mpeg,audio/wav"
                        aria-label="Audio clip"
                        className="hidden"
                        disabled={!hasAccess || isUploading}
                    />
                </div>

                {hasAccess && (
                    <label className="flex items-start gap-3 text-sm leading-relaxed text-stone-700">
                        <input type="checkbox" checked={permitted} onChange={(e) => setPermitted(e.target.checked)} disabled={isUploading} className="mt-0.5 size-5 shrink-0 accent-night" />
                        This is my voice, or I have this person&apos;s permission to use it.
                    </label>
                )}

                {!hasAccess ? (
                    <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 flex items-start gap-3 mt-4">
                        <AlertCircle className="text-amber-600 mt-0.5 shrink-0" size={18} />
                        <div>
                            <p className="text-sm font-semibold text-amber-900 mb-1">Included with Core and Pro</p>
                            <p className="text-xs text-amber-700 mb-3">Choose either plan to add a voice of your own.</p>
                            <Button
                                size="sm"
                                className="bg-night hover:bg-hour text-white rounded-lg w-full"
                                onClick={onUpgradeClick}
                            >
                                See plans
                            </Button>
                        </div>
                    </div>
                ) : (
                    <Button
                        onClick={handleClone}
                        disabled={isUploading || !file || !name.trim() || !permitted}
                        className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-6"
                    >
                        {isUploading ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Creating your voice…
                            </>
                        ) : (
                            <>
                                <Wand2 className="mr-2 h-5 w-5" />
                                Create this voice
                            </>
                        )}
                    </Button>
                )}
            </div>

            <StatusModal
                isOpen={modalConfig.isOpen}
                onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
                title={modalConfig.title}
                message={modalConfig.message}
                variant={modalConfig.variant}
            />
        </div>
    );
}
