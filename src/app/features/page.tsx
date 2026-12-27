import { Conversation } from "@/components/landing/ui/conversation"
import { Heading } from "@/components/landing/ui/heading"
import { BriefingExample, CallExample, GoalExample, JournalExample, RemindersExample } from "@/components/site/examples"
import { Block, PublicPage } from "@/components/site/public-page"

/** The order is the story: one day, from waking up to writing it down. */
const DAY = [
    {
        time: "7:30 AM",
        title: "Start with where you left off",
        text: "Open the app to a short briefing drawn from your goals, reminders and recent conversations. No blank screen, and no explaining yourself again.",
        example: <BriefingExample />,
    },
    {
        time: "1 PM",
        title: "Say it once, and it keeps track",
        text: "Mention something you want to do and Nuravya can save it as a goal or a reminder. You can add, finish or remove them yourself at any time.",
        example: <div className="grid gap-4"><GoalExample /><RemindersExample /></div>,
    },
    {
        time: "6 PM",
        title: "Call when typing is too much",
        text: "Talk out loud, the way you would on the phone. Your companion brings the same memories to the call. Voice calls are part of Core and Pro.",
        example: <CallExample />,
    },
    {
        time: "9 PM",
        title: "Pick who you talk to",
        text: "Create a character with its own name, personality and voice. A patient listener for tonight, a blunt coach for Monday.",
        example: (
            <Conversation
                lines={[
                    { from: "you", text: "Be honest. Am I avoiding this?" },
                    { from: "nuravya", text: "A little. You've mentioned that email three times this week. Want to write it together?" },
                ]}
            />
        ),
    },
    {
        time: "11 PM",
        title: "Wake up to a page you didn't write",
        text: "At night, the day's conversations become a short journal entry. On Core and Pro, insights also show how your mood has moved over the week.",
        example: <JournalExample />,
    },
]

export default function FeaturesPage() {
    return (
        <PublicPage
            title="One day with Nuravya."
            description="The easiest way to explain what it does is to follow it from morning to night. The conversations and names here are examples."
            invitation="Your day could start with a hello."
        >
            <Block>
                <ol className="flex flex-col gap-24 md:gap-32">
                    {DAY.map((moment) => (
                        <li key={moment.time} className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
                            <div>
                                <p className="mb-3 text-lg font-semibold text-hour">{moment.time}</p>
                                <Heading className="max-w-[16ch] md:text-[clamp(2rem,3.4vw,3rem)]">{moment.title}</Heading>
                                <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-night/80">{moment.text}</p>
                            </div>
                            <div className="rounded-[2rem] bg-[#DCE6F8] p-5 md:p-10">{moment.example}</div>
                        </li>
                    ))}
                </ol>
            </Block>
        </PublicPage>
    )
}
