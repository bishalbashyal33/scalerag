"use client";

import { useState, useRef, useEffect } from "react";
import { askQuestion } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Bot, Sparkles, BookOpen } from "lucide-react";

interface Message {
    role: "user" | "assistant";
    content: string;
    plan?: string[];
    sources?: string[];
}

export default function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const result = await askQuestion(input);
            const assistantMessage: Message = {
                role: "assistant",
                content: result.answer,
                plan: result.plan,
                sources: result.sources,
            };
            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: Message = {
                role: "assistant",
                content: "I'm sorry, I encountered a technical issue while processing your knowledge request. Please try again.",
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex-1 flex flex-col min-h-0">
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide"
            >
                <AnimatePresence initial={false}>
                    {messages.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="h-full flex flex-col items-center justify-center text-center space-y-4 max-w-sm mx-auto"
                        >
                            <div className="w-16 h-16 rounded-3xl bg-accent/10 flex items-center justify-center mb-2 animate-float">
                                <Sparkles className="w-8 h-8 text-accent" />
                            </div>
                            <h3 className="text-xl font-bold">Unleash Your Data</h3>
                            <p className="text-sm text-muted">
                                Ask sophisticated questions about your knowledge base and receive grounded, agent-verified answers.
                            </p>
                        </motion.div>
                    )}
                    {messages.map((m, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            className={`flex gap-4 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                        >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-accent/20 text-accent" : "bg-white/10 text-white"
                                }`}>
                                {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                            </div>

                            <div className={`max-w-[85%] space-y-2 ${m.role === "user" ? "items-end" : "items-start"}`}>
                                <div
                                    className={`rounded-2xl px-5 py-3 text-sm leading-relaxed ${m.role === "user"
                                            ? "bg-accent text-black font-medium shadow-lg"
                                            : "glass text-zinc-100"
                                        }`}
                                >
                                    {m.content}
                                </div>

                                {m.plan && m.plan.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        className="ml-2 p-4 rounded-xl bg-zinc-900/50 border border-border/50 space-y-3"
                                    >
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-accent uppercase tracking-widest">
                                            <Sparkles className="w-3 h-3" /> Thought Process
                                        </div>
                                        <ul className="space-y-2">
                                            {m.plan.map((step, si) => (
                                                <li key={si} className="text-xs text-muted flex gap-2">
                                                    <span className="text-accent">•</span> {step}
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )}

                                {m.sources && m.sources.length > 0 && (
                                    <div className="flex flex-wrap gap-2 ml-2 mt-2">
                                        {m.sources.map((source, si) => (
                                            <div key={si} className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] text-muted flex items-center gap-1">
                                                <BookOpen className="w-3 h-3" /> {source}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-4"
                        >
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center animate-pulse">
                                <Bot className="w-4 h-4 text-zinc-500" />
                            </div>
                            <div className="glass rounded-2xl px-5 py-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <form onSubmit={handleSubmit} className="p-6 bg-zinc-900/50 backdrop-blur-xl border-t border-border/50">
                <div className="relative group">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask anything about your data..."
                        className="w-full bg-zinc-950/80 border border-border/50 rounded-2xl pl-5 pr-14 py-4 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/50 transition-all placeholder:text-zinc-600 shadow-inner"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        className="absolute right-2 top-2 bottom-2 w-10 bg-accent hover:bg-accent/90 text-black flex items-center justify-center rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:grayscale"
                        disabled={isLoading || !input.trim()}
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
                <p className="mt-3 text-[10px] text-center text-muted">
                    Scalable RAG can make mistakes. Verify important information.
                </p>
            </form>
        </div>
    );
}
