"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AppPage, Empty } from "@/components/site/app-page";
import { useAuth } from "@/components/auth/auth-provider";
import { useRouter } from "next/navigation";
import { apiGet, apiDelete } from "@/lib/api";
import { ChevronRight, Loader2, MessageSquare, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface MemoryStats {
  total_conversations: number;
  total_messages: number;
  memory_since: string | null;
  encrypted: boolean;
}

interface ConversationItem {
  id: string;
  session_id: string;
  started_at: string | null;
  message_count: number;
  mode: string;
}

interface MessageItem {
  id: string;
  role: string;
  content: string;
  emotion: string | null;
  created_at: string | null;
}

export default function MemoryPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<MemoryStats | null>(null);
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [selectedConv, setSelectedConv] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [deletingAll, setDeletingAll] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push("/");
  }, [user, authLoading, router]);

  // Fetch stats and conversations
  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsData, convData] = await Promise.all([
          apiGet<MemoryStats>("/api/memory/stats"),
          apiGet<ConversationItem[]>("/api/memory/conversations?limit=50"),
        ]);
        setStats(statsData);
        setConversations(convData);
      } catch (err) {
        console.warn("Failed to load memory:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const loadMessages = async (convId: string) => {
    setSelectedConv(convId);
    setMessagesLoading(true);
    try {
      const msgs = await apiGet<MessageItem[]>(`/api/memory/conversations/${convId}/messages`);
      setMessages(msgs);
    } catch (err) {
      console.warn("Failed to load messages:", err);
    } finally {
      setMessagesLoading(false);
    }
  };

  const deleteConversation = async (convId: string) => {
    if (!confirm("Permanently delete this conversation?")) return;
    setDeleting(convId);
    try {
      await apiDelete(`/api/memory/conversations/${convId}`);
      setConversations((prev) => prev.filter((c) => c.id !== convId));
      if (selectedConv === convId) {
        setSelectedConv(null);
        setMessages([]);
      }
      // Refresh stats
      const newStats = await apiGet<MemoryStats>("/api/memory/stats");
      setStats(newStats);
    } catch (err) {
      console.warn("Failed to delete:", err);
      alert("This conversation was not deleted. Please try again.");
    } finally {
      setDeleting(null);
    }
  };

  const deleteAllMemory = async () => {
    if (!confirm("⚠️ This will permanently delete ALL your conversations, memories, journal entries and insights. Goals and reminders are kept. This action cannot be undone. Are you sure?")) return;
    setDeletingAll(true);
    try {
      await apiDelete("/api/memory/all");
      setConversations([]);
      setMessages([]);
      setSelectedConv(null);
      setStats({ total_conversations: 0, total_messages: 0, memory_since: null, encrypted: true });
    } catch (err) {
      console.warn("Failed to delete all:", err);
      alert("Your memories were not deleted. Please try again.");
    } finally {
      setDeletingAll(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-day flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }


  return (
    <AppPage
      wide
      title="Memory"
      description={stats?.memory_since
        ? `${stats.total_messages.toLocaleString("en-US")} messages in ${stats.total_conversations} ${stats.total_conversations === 1 ? "conversation" : "conversations"} since ${new Date(stats.memory_since).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Messages are encrypted, and you can delete any of them.`
        : "Every conversation you've had, and the controls to delete it."}
      action={conversations.length > 0 && (
        <Button variant="outline" className="text-red-700" onClick={deleteAllMemory} disabled={deletingAll}>
          {deletingAll ? "Deleting..." : "Delete everything"}
        </Button>
      )}
    >
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
            </div>
          ) : conversations.length === 0 ? (
            <Empty title="Nothing to remember yet" action={<Button asChild><Link href="/chat">Start a chat</Link></Button>}>
              Once you talk to Nuravya, your conversations appear here.
            </Empty>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Conversation List */}
              <div className="md:col-span-1 space-y-2">
                <h2 className="font-semibold text-night mb-3">Conversations</h2>
                <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
                  {conversations.map((conv) => (
                    <motion.button
                      key={conv.id}
                      onClick={() => loadMessages(conv.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all group ${selectedConv === conv.id
                          ? "bg-amber-50 border-amber-200 shadow-sm"
                          : "bg-white border-stone-200 hover:border-amber-200 hover:shadow-sm"
                        }`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-stone-900 truncate">
                            {conv.started_at
                              ? new Date(conv.started_at).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
                              : "Conversation"}
                          </p>
                          <p className="text-xs text-stone-500 mt-0.5">
                            {conv.message_count} messages, {conv.mode === "voice" ? "call" : "text"}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); deleteConversation(conv.id); }}
                            className="p-1.5 rounded-lg text-stone-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            {deleting === conv.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                          </button>
                          <ChevronRight size={14} className="text-stone-400" />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Message View */}
              <div className="md:col-span-2">
                <h2 className="font-semibold text-night mb-3">Messages</h2>
                <div className="bg-white rounded-3xl overflow-hidden">
                  {!selectedConv ? (
                    <div className="p-12 text-center text-stone-400">
                      <MessageSquare className="mx-auto mb-3" size={32} />
                      <p>Choose a conversation to read it</p>
                    </div>
                  ) : messagesLoading ? (
                    <div className="p-12 flex justify-center">
                      <Loader2 className="w-6 h-6 animate-spin text-amber-500" />
                    </div>
                  ) : (
                    <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === "user"
                                ? "bg-night text-white rounded-br-md"
                                : "bg-peach text-night rounded-bl-md"
                              }`}
                          >
                            <p className="whitespace-pre-wrap">{msg.content}</p>
                            {msg.created_at && (
                              <p className="text-xs opacity-75 mt-1">
                                {new Date(msg.created_at).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
    </AppPage>
  );
}
