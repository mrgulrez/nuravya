"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api";
import { format } from "date-fns";
import { AppPage, Empty, Loading, Notice } from "@/components/site/app-page";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Goal {
    id: string;
    title: string;
    description?: string;
    target_date?: string;
    status: string;
    progress_notes: { date: string; note: string }[];
    created_at: string;
}

export default function GoalsPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [goals, setGoals] = useState<Goal[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [showNewGoal, setShowNewGoal] = useState(false);
    
    // New Goal Form
    const [newGoal, setNewGoal] = useState({
        title: "",
        description: "",
        target_date: ""
    });

    const fetchGoals = async () => {
        setError("");
        try {
            const data = await apiGet<Goal[]>("/api/goals");
            setGoals(data || []);
        } catch (error) {
            console.error("Failed to fetch goals:", error);
            setError("Your goals didn't load.");
        } finally {
            setIsLoading(false);
        }
    };

    // The ID token only exists once auth has finished loading
    useEffect(() => {
        if (authLoading) return;
        if (user) fetchGoals();
        else router.push("/");
    }, [authLoading, user, router]);

    const handleCreateGoal = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newGoal.title) return;

        try {
            // An empty date is not a date; leave it out
            await apiPost("/api/goals", { ...newGoal, target_date: newGoal.target_date || undefined });
            setNewGoal({ title: "", description: "", target_date: "" });
            setShowNewGoal(false);
            fetchGoals();
        } catch (error) {
            console.error("Failed to create goal:", error);
            setError("That goal wasn't saved. Try again.");
        }
    };

    const handleComplete = async (id: string) => {
        try {
            await apiPut(`/api/goals/${id}/complete`, {});
            fetchGoals();
        } catch (error) {
            console.error("Failed to complete goal:", error);
            setError("That goal wasn't updated. Try again.");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Remove this goal?")) return;
        try {
            await apiDelete(`/api/goals/${id}`);
            fetchGoals();
        } catch (error) {
            console.error("Failed to delete goal:", error);
            setError("That goal wasn't removed. Try again.");
        }
    };

    const getRemainingDays = (dateStr?: string) => {
        if (!dateStr) return null;
        const target = new Date(dateStr);
        const now = new Date();
        const diffTime = target.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <AppPage
            title="Goals"
            description="The things you said you wanted to do. Nuravya can save them from a chat, or you can add one here."
            action={<Button onClick={() => setShowNewGoal(true)}><Plus size={18} aria-hidden="true" className="mr-2" />Add a goal</Button>}
        >
            {error && <Notice onRetry={fetchGoals}>{error}</Notice>}

            {isLoading ? (
                <Loading label="Getting your goals..." />
            ) : goals.length === 0 && !error ? (
                <Empty title="Nothing here yet" action={<Button onClick={() => setShowNewGoal(true)}>Add your first goal</Button>}>
                    Start small. Something you could finish this month is a good first goal.
                </Empty>
            ) : (
                <ul className="flex flex-col gap-4">
                    {goals.map((goal) => {
                        const daysLeft = getRemainingDays(goal.target_date);
                        const lastNote = goal.progress_notes.at(-1);
                        return (
                            <li key={goal.id} className="flex items-start justify-between gap-5 rounded-3xl bg-white p-6 md:p-8">
                                <div>
                                    <h2 className="font-heading text-xl font-semibold md:text-2xl">{goal.title}</h2>
                                    {goal.description && <p className="mt-2 max-w-[56ch] leading-relaxed text-night/80">{goal.description}</p>}
                                    <p className={cn("mt-4", daysLeft !== null && daysLeft < 0 ? "font-semibold text-red-700" : "text-night/70")}>
                                        {goal.target_date
                                            ? `By ${format(new Date(goal.target_date), "d MMMM yyyy")}${daysLeft === null ? "" : daysLeft < 0 ? ", date has passed" : daysLeft === 0 ? ", today" : `, ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}`
                                            : `Started ${format(new Date(goal.created_at), "d MMMM")}`}
                                    </p>
                                    {lastNote && <p className="mt-2 text-night/70">Last note: “{lastNote.note}”</p>}
                                </div>
                                <div className="flex shrink-0 flex-col gap-2">
                                    <button type="button" onClick={() => handleComplete(goal.id)} aria-label={`Mark "${goal.title}" as done`} title="Mark as done" className="grid size-11 place-items-center rounded-full bg-night text-white transition-colors hover:bg-hour">
                                        <Check size={20} aria-hidden="true" />
                                    </button>
                                    <button type="button" onClick={() => handleDelete(goal.id)} aria-label={`Remove "${goal.title}"`} title="Remove" className="grid size-11 place-items-center rounded-full text-night/60 transition-colors hover:bg-red-50 hover:text-red-700">
                                        <Trash2 size={18} aria-hidden="true" />
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            {/* New Goal Modal */}
            <AnimatePresence>
                {showNewGoal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
                        <motion.div 
                            role="dialog" aria-modal="true" aria-label="Add a goal"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl"
                        >
                            <h2 className="text-2xl font-heading font-bold mb-6">Add a goal</h2>
                            <form onSubmit={handleCreateGoal} className="flex flex-col gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="goal-title" className="mb-1 block font-semibold text-night">What do you want to do?</label>
                                    <input id="goal-title" 
                                        autoFocus
                                        required
                                        type="text" 
                                        placeholder="Run 5k without stopping"
                                        className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white transition-all text-stone-800 font-medium"
                                        value={newGoal.title}
                                        onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="goal-details" className="mb-1 block font-semibold text-night">Details (optional)</label>
                                    <textarea id="goal-details" 
                                        placeholder="Why it matters to you"
                                        rows={3}
                                        className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white transition-all text-stone-800 font-medium resize-none"
                                        value={newGoal.description}
                                        onChange={e => setNewGoal({...newGoal, description: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="goal-date" className="mb-1 block font-semibold text-night">Finish by (optional)</label>
                                    <input id="goal-date" 
                                        type="date" 
                                        className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white transition-all text-stone-800 font-medium"
                                        value={newGoal.target_date}
                                        onChange={e => setNewGoal({...newGoal, target_date: e.target.value})}
                                    />
                                </div>
                                <div className="flex gap-3 mt-4">
                                    <button 
                                        type="button"
                                        onClick={() => setShowNewGoal(false)}
                                        className="flex-1 px-6 py-3 rounded-2xl font-bold text-stone-500 hover:bg-stone-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        className="flex-1 bg-night text-white px-6 py-3 rounded-2xl font-bold hover:bg-hour shadow-lg active:scale-95 transition-all"
                                    >
                                        Save goal
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AppPage>
    );
}
