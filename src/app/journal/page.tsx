"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { apiGet } from "@/lib/api";
import { AppPage, Empty, Loading, Notice } from "@/components/site/app-page";
import { Button } from "@/components/ui/button";
import { format, parseISO } from "date-fns";

interface JournalEntry {
    id: string;
    entry_date: string;
    content: string;
    mood_summary: string;
    key_topics: string[];
    created_at: string;
}

export default function JournalPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [failed, setFailed] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // The ID token only exists once auth has finished loading
    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            router.push("/");
            return;
        }
        const fetchEntries = async () => {
            try {
                const data = await apiGet<JournalEntry[]>("/api/journal");
                setEntries(data || []);
            } catch (error) {
                console.error("Failed to fetch journal entries:", error);
                setFailed(true);
            } finally {
                setIsLoading(false);
            }
        };
        fetchEntries();
    }, [authLoading, user, router]);

    return (
        <AppPage title="Journal" description="Each night, Nuravya turns the day's conversations into a short entry. You don't have to write a thing.">
            {failed && <Notice onRetry={() => window.location.reload()}>Your journal didn&apos;t load.</Notice>}
            {isLoading ? (
                <Loading label="Opening your journal..." />
            ) : entries.length === 0 && !failed ? (
                <Empty title="Your first page is still blank" action={<Button asChild><Link href="/chat">Tell it about today</Link></Button>}>
                    Talk to Nuravya today, and an entry will be waiting for you here tomorrow.
                </Empty>
            ) : (
                <ol className="flex flex-col gap-6">
                    {entries.map((entry) => (
                        <li key={entry.id}>
                            <article className="rounded-3xl bg-white p-7 md:p-10">
                                <h2 className="font-heading text-xl font-semibold text-hour">{format(parseISO(entry.entry_date), "EEEE d MMMM")}</h2>
                                <div className="mt-5 max-w-[62ch] space-y-4 text-lg leading-relaxed">
                                    {entry.content.split("\n").filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                                </div>
                                {entry.mood_summary && <p className="mt-6 text-night/75">Feeling {entry.mood_summary.toLowerCase()}</p>}
                                {entry.key_topics?.length > 0 && <p className="mt-1 text-night/75">You talked about {entry.key_topics.map((topic) => topic.trim()).join(", ")}</p>}
                            </article>
                        </li>
                    ))}
                </ol>
            )}
        </AppPage>
    );
}
