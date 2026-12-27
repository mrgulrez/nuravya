export type ChatMessage = {
    id: string;
    sender: "api" | "user";
    text: string;
    /** When it was sent, as an ISO date. */
    at: string | null;
    /** Why this message was not sent, or why a reply stopped early. */
    problem?: "offline" | "limit" | "signed-out" | "failed" | "cut-off";
};

export type Notice = { title: string; message: string; action?: { label: string; onClick: () => void } };

/** The longest message the server accepts. */
export const MESSAGE_LIMIT = 4000;

/** The longest reply the server can read aloud. */
export const SPEAK_LIMIT = 2000;

export const newSessionId = () => `session_${Date.now()}`;

export const CHAT_SUGGESTIONS = [
    "Ask me about my day",
    "I can't tell what I'm feeling",
    "Help me plan tomorrow",
    "I have something big coming up",
] as const;

export function problemFor(status: number): ChatMessage["problem"] {
    if (status === 429) return "limit";
    if (status === 401) return "signed-out";
    return "failed";
}

/** A label above the first message, and wherever an hour or a day has passed. */
export function timeLabel(at: string | null, previous: string | null | undefined, now = new Date()): string | null {
    if (!at) return null;
    const date = new Date(at);
    if (previous && date.getTime() - new Date(previous).getTime() < 36e5 && date.toDateString() === new Date(previous).toDateString()) return null;
    const days = Math.round((new Date(now.toDateString()).getTime() - new Date(date.toDateString()).getTime()) / 864e5);
    const day = days <= 0 ? "Today" : days === 1 ? "Yesterday" : date.toLocaleDateString("en-IN", { day: "numeric", month: "long" });
    return `${day}, ${date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
}

/** The server lists helplines when someone may be at risk. Make each one a tap away. */
export function linkHelplines(text: string): string {
    if (!text.includes("Tele-MANAS 14416")) return text;
    return text
        .replace("14416", "[14416](tel:14416)")
        .replace("emergency 112", "emergency [112](tel:112)")
        .replace("call or text 988", "call or text [988](tel:988)")
        .replace("Samaritans 116 123", "Samaritans [116 123](tel:116123)")
        .replace(/(?<![/.\w])findahelpline\.com/, "[findahelpline.com](https://findahelpline.com)");
}

/** A synthesized ringback tone with an explicit lifecycle. */
export class RingingSession {
    private ctx: AudioContext | null = null;
    private osc1: OscillatorNode | null = null;
    private osc2: OscillatorNode | null = null;
    private gain: GainNode | null = null;

    start() {
        try {
            this.ctx = new window.AudioContext();
            this.gain = this.ctx.createGain();
            this.osc1 = this.ctx.createOscillator();
            this.osc2 = this.ctx.createOscillator();
            this.osc1.frequency.setValueAtTime(440, this.ctx.currentTime);
            this.osc2.frequency.setValueAtTime(480, this.ctx.currentTime);
            this.osc1.connect(this.gain);
            this.osc2.connect(this.gain);
            this.gain.connect(this.ctx.destination);

            const now = this.ctx.currentTime;
            this.gain.gain.setValueAtTime(0, now);
            for (let offset = 0; offset < 60; offset += 6) {
                this.gain.gain.linearRampToValueAtTime(0.15, now + offset + 0.1);
                this.gain.gain.linearRampToValueAtTime(0.15, now + offset + 2);
                this.gain.gain.linearRampToValueAtTime(0, now + offset + 2.1);
            }
            this.osc1.start();
            this.osc2.start();
        } catch (error) {
            console.error("Failed to start ringing synthesis:", error);
        }
    }

    stop() {
        if (!this.ctx) return;
        this.osc1?.stop();
        this.osc2?.stop();
        void this.ctx.close();
        this.ctx = null;
    }
}
