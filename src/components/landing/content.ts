/**
 * Landing page copy, kept apart from layout so it can be edited safely.
 * Plans and FAQs live in site.config.ts because other pages share them.
 * Conversations here are illustrative. Do not add ratings or usage numbers
 * unless they can be sourced.
 */

export type Speaker = "you" | "nuravya"
export type Line = { from: Speaker; text: string }

export const HERO = {
    title: "Someone to talk to.\nSomething that remembers.",
    description:
        "Talk about your day, or think out loud. Nuravya is an AI companion that listens, remembers, and picks up where you left off.",
    primary: { label: "Meet Nuravya", href: "/chat" },
    secondary: { label: "Explore companions", href: "/discover" },
    note: "Text chat is free, with no card needed. The pendant shown is a concept we're designing, added to the video by computer.",
} as const

export const HERO_PREVIEW = {
    lines: [
        { from: "you", text: "Finally home." },
        { from: "nuravya", text: "Welcome back. How did the presentation go? You were worried about the opening." },
        { from: "you", text: "They laughed at the first line. I was fine after that." },
    ] satisfies readonly Line[],
    memoryTitle: "It remembers what you said on Tuesday",
    memory: "So on Thursday it asks how the presentation went, and whether the opening landed.",
} as const

export type VoiceSample = { id: string; label: string; src: string }

export const VOICES: readonly VoiceSample[] = [
    { id: "warm", label: "Warm", src: "/previews/cartesia-warm-en.mp3" },
    { id: "calm", label: "Calm", src: "/previews/cartesia-calm-en.mp3" },
    { id: "kind", label: "Kind", src: "/previews/cartesia-kind-en.mp3" },
    { id: "easygoing", label: "Conversational", src: "/previews/cartesia-conversationalist-male.mp3" },
    { id: "hindi", label: "Playful Hindi", src: "/previews/cartesia-playful-hindi.mp3" },
]

export const MANIFESTO = {
    title: "People need to be heard.",
    text: "Most AI helps you do more. Nuravya makes room for how you feel, and remembers why it matters.",
} as const

export type Memory = { id: string; text: string }
export type StoryStep = { id: string; when: string; title: string; lines: readonly Line[]; memories: readonly Memory[]; recalls?: string }

export const MEMORY_STORY = {
    title: "Pick up where you left off.",
    description: "Here is how one ordinary week could sound.",
    panelTitle: "What Nuravya remembers",
    steps: [
        {
            id: "tuesday",
            when: "Tuesday, 11:40 PM",
            title: "You say what's on your mind",
            lines: [
                { from: "you", text: "I'm presenting to the whole team on Thursday. I keep rehearsing it in my head." },
                { from: "nuravya", text: "Which part do you keep going back to?" },
                { from: "you", text: "The opening. If I lose them there, I lose them." },
            ],
            memories: [{ id: "presentation", text: "Presenting to the team on Thursday, worried about the opening" }],
        },
        {
            id: "wednesday",
            when: "Wednesday, 7:15 PM",
            title: "It keeps the small things too",
            lines: [
                { from: "you", text: "Took Mochi out for an hour. First time all week my head was quiet." },
                { from: "nuravya", text: "A long walk with your dog sounds like what today needed." },
            ],
            memories: [
                { id: "mochi", text: "Has a dog called Mochi" },
                { id: "walks", text: "Long walks help quiet the mind" },
            ],
        },
        {
            id: "thursday",
            when: "Thursday, 6:05 PM",
            title: "Next time, it already knows",
            lines: [
                { from: "you", text: "Finally home." },
                { from: "nuravya", text: "Welcome back. How did the presentation go? You were worried about the opening." },
                { from: "you", text: "They laughed at the first line. I was fine after that." },
            ],
            memories: [],
            recalls: "presentation",
        },
    ] satisfies readonly StoryStep[],
} as const

export type Character = { id: string; name: string; trait: string; about: string; reply: string }

export const CHARACTERS = {
    title: "Find a personality that feels right.",
    description: "Some days need patience, some need a push. Pick a character to see how each one answers the same message.",
    message: "I said no to something I really wanted today.",
    items: [
        { id: "aria", name: "Aria", trait: "Warm and patient", about: "Listens first. Good for long days and late nights.", reply: "That sounds hard, and brave. What made you decide?" },
        { id: "nova", name: "Nova", trait: "Direct and upbeat", about: "Keeps you moving. Good for goals and tough decisions.", reply: "Okay. You protected something by saying no. Name it, and we'll build on it." },
        { id: "sage", name: "Sage", trait: "Curious and calm", about: "Asks better questions. Good for thinking things through.", reply: "Interesting. If a friend told you this, what would you notice about them?" },
    ] satisfies readonly Character[],
} as const

export type Temperament = { id: string; label: string; greeting: string }

/** Mirrors what the app can do: a name, a personality, a preset voice or an uploaded clip. */
export const STUDIO = {
    title: "Or make someone new.",
    description: "Give them a name, a way of being and a voice. Press a voice to hear it and watch them respond.",
    nameLabel: "Name",
    defaultName: "Mira",
    unnamed: "whoever you need",
    temperamentLabel: "Way of being",
    temperaments: [
        { id: "gentle", label: "Gentle", greeting: "Take your time." },
        { id: "curious", label: "Curious", greeting: "What's been on your mind?" },
        { id: "playful", label: "Playful", greeting: "Tell me something odd about today." },
        { id: "direct", label: "Direct", greeting: "One thing at a time. What's first?" },
    ] satisfies readonly Temperament[],
    voiceLabel: "Voice",
    action: { label: "Create a character in chat", href: "/chat" },
    actionNote: "We'll fill in the form for you. You can change anything before you save.",
} as const

/** Voice cloning. Matches the form in Settings and what Core and Pro include. */
export const OWN_VOICE = {
    title: "Or bring a voice of your own.",
    description: "Nuravya can learn a voice from one short recording. The next time you call Nuravya, that's the voice that answers.",
    steps: [
        { title: "Record about ten seconds", text: "One person, speaking naturally, somewhere quiet. English or Hindi." },
        { title: "Upload it and give it a name", text: "It's your voice, or you have that person's permission. We ask you to confirm it." },
        { title: "Call Nuravya", text: "It now speaks to you in that voice. You can switch back at any time." },
    ],
    note: "Included with Core and Pro.",
    action: { label: "See plans", href: "/pricing" },
    example: { name: "My voice", file: "my-voice.wav", length: "0:12", language: "English", consent: "This is my voice, or I have this person's permission to use it.", button: "Create this voice" },
} as const

export type Way = { title: string; text: string; link?: { label: string; href: string } }

export type DeviceViewCopy = { id: "front" | "back" | "charging"; label: string; title: string; picture: string; parts: readonly { name: string; text: string }[] }

/** The wearable is not on sale. Keep the status line until it is. */
export const WEARABLE = {
    title: "Soon, you can wear it.",
    description: "We're designing a small pendant that listens through your day. When you want to talk, your companion already knows what happened.",
    status: "In development. The design shown here is a concept and may change. There is no release date yet.",
    views: [
        {
            id: "front", label: "Front", title: "Small enough to forget you're wearing it",
            picture: "The front of the pendant: dark glass in an aluminium body on a woven cord, with two microphone holes, a small amber light and a switch on the edge",
            parts: [
                { name: "Two microphones", text: "At the lower edge of the glass, facing up toward your voice." },
                { name: "Listening light", text: "Amber whenever the microphones are on, so the people around you know too." },
                { name: "Mute switch", text: "On the side. Slide it to turn the microphones off." },
            ],
        },
        {
            id: "back", label: "Back", title: "Wireless, with no port and no pins",
            picture: "The back of the pendant: a pale cover in a steel ring, marked with a charging coil and the words Wireless charging",
            parts: [
                { name: "Wireless charging", text: "The charging coil sits under the back cover, inside the ring." },
                { name: "Bluetooth", text: "It pairs with your phone, and your phone does the rest." },
                { name: "Aluminium body", text: "36 mm across and 10 mm thick, about the size of a wristwatch face." },
            ],
        },
        {
            id: "charging", label: "Charging", title: "Set it down at night. It charges.",
            picture: "The pendant lying on a round wireless charging pad, with a USB-C cable beside it",
            parts: [
                { name: "Charging pad", text: "Lay the pendant on the pad, back side down. There is nothing to plug into it." },
                { name: "USB-C cable", text: "The pad runs from a USB-C charger, like the one for most phones." },
                { name: "Charging light", text: "The amber light breathes slowly while it charges." },
            ],
        },
    ] satisfies readonly DeviceViewCopy[],
    photos: {
        caption: "Images of the pendant are computer renderings of the concept.",
        desk: { alt: "The pendant on an oak desk beside a phone showing a Nuravya chat, a leather notebook and a teacup" },
        night: {
            alt: "The pendant on its charging pad on a bedside table in the evening, next to a phone on a Nuravya call",
            title: "Charges while you sleep.",
            text: "Lay it on the pad beside your phone. No port, no pins, nothing to line up.",
        },
        close: {
            alt: "The pendant leaning against a leather notebook, its amber light on",
            title: "You can see when it's listening.",
            text: "The amber light is on whenever the microphones are. Slide the switch and both go off.",
        },
    },
    form: {
        label: "Hear about it first",
        action: "Notify me",
        sent: "You're on the list. We'll email you about the wearable.",
        failed: "We couldn't save your email. Check your connection and try again.",
    },
    waysTitle: "One companion, wherever you reach for it",
    ways: [
        { title: "Wear it", text: "The pendant is being designed to listen through the day and pass what matters to your companion." },
        { title: "Call it", text: "Talk out loud from your phone or the web. Voice calls come with Core and Pro.", link: { label: "See plans", href: "/pricing" } },
        { title: "Chat with it", text: "Type whenever talking isn't an option. Text chat is free.", link: { label: "Start a free chat", href: "/chat" } },
    ] satisfies readonly Way[] as readonly Way[],
} as const

export type Moment = { id: "late" | "commute" | "meeting" | "home"; label: string; time: string; photo: "night" | "day"; story: string; title: string; lines: readonly Line[] }

export const MOMENTS = {
    title: "For the life between meetings.",
    description: "Big city, full calendar, no one to say it to. Choose a moment to see how a conversation might go.",
    items: [
        {
            id: "late", label: "Working late", title: "The office is empty. Your head isn't.",
            time: "10:52", photo: "night", story: "Everyone has gone home and the email is still a draft.",
            lines: [
                { from: "you", text: "Still here. I keep rewriting the same email to my manager." },
                { from: "nuravya", text: "What are you afraid it says about you? Tell me that part, then we'll write it in three lines." },
            ],
        },
        {
            id: "commute", label: "On the commute", title: "Forty minutes, standing, thinking.",
            time: "8:41", photo: "day", story: "No seat, no signal for a call. Typing works fine.",
            lines: [
                { from: "you", text: "I already feel behind and it's not even nine." },
                { from: "nuravya", text: "Then let's pick one thing that would make today feel okay. What comes to mind?" },
            ],
        },
        {
            id: "meeting", label: "Before a big meeting", title: "Say it here before you say it there.",
            time: "10:05", photo: "day", story: "An hour to go. Practise with someone who won't mind hearing it again.",
            lines: [
                { from: "you", text: "Can I practise the opening again? It's in an hour." },
                { from: "nuravya", text: "Yes. Start from the first line, and stop after a minute this time." },
            ],
        },
        {
            id: "home", label: "Home, still at work", title: "When you can't switch off.",
            time: "11:38", photo: "night", story: "The laptop is closed. The meeting is still running in your head.",
            lines: [
                { from: "you", text: "I'm home but I'm still in that meeting." },
                { from: "nuravya", text: "It followed you. Tell me the loudest part first. We don't have to solve it tonight." },
            ],
        },
    ] satisfies readonly Moment[],
} as const

export const PRIVACY = {
    title: "Your memories. Your control.",
    description: "Try it. Remove something from this example, the same way you can in your own account.",
    demoMemories: [
        { id: "mochi", text: "Has a dog called Mochi" },
        { id: "interview", text: "Preparing for an interview in March" },
        { id: "sister", text: "Had an argument with their sister" },
    ] satisfies readonly Memory[],
    promises: [
        { title: "We never sell your conversations", text: "Nuravya is paid for by subscriptions, not by your personal life." },
        { title: "Encrypted before it is stored", text: "Your history is tied to your signed-in account and protected on the way to us." },
        { title: "Honest about what this is", text: "Nuravya is an AI, not a therapist. It has no clinical trials or security certifications behind it, and we won't imply otherwise." },
    ],
    link: { label: "Read how security works", href: "/security" },
} as const

export const PLANS_COPY = {
    title: "Start with a chat. Add a voice when you want one.",
    link: { label: "Compare plans in detail", href: "/pricing" },
} as const

export const QUESTIONS_TITLE = "Questions people ask first"

export const CLOSING = {
    title: "Every conversation starts somewhere.",
    action: { label: "Meet Nuravya", href: "/chat" },
} as const
