"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import ChatInterface from "@/components/ChatInterface";
import { uploadDocument } from "@/lib/api";
import { Upload, MessageSquare, Database, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatPage() {
    const [isUploading, setIsUploading] = useState(false);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return;
        setIsUploading(true);
        try {
            await uploadDocument(e.target.files[0]);
            // You might want a better notification system here
        } catch (error) {
            console.error(error);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col pt-16">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 flex gap-8">
                {/* Sidebar */}
                <div className="hidden lg:flex w-72 flex-col gap-6">
                    <div className="p-6 rounded-2xl glass space-y-4">
                        <h3 className="font-bold flex items-center gap-2">
                            <Database className="w-4 h-4 text-accent" /> Knowledge Base
                        </h3>
                        <p className="text-xs text-muted">Upload documents to expand the system's intelligence.</p>

                        <label className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-accent text-black font-bold text-sm cursor-pointer hover:bg-accent/90 transition-all active:scale-95">
                            <Upload className="w-4 h-4" />
                            {isUploading ? "Uploading..." : "Upload PDF"}
                            <input
                                type="file"
                                className="hidden"
                                accept=".pdf"
                                onChange={handleFileUpload}
                                disabled={isUploading}
                            />
                        </label>
                    </div>

                    <div className="p-6 rounded-2xl glass flex-1 space-y-4">
                        <h3 className="font-bold flex items-center gap-2 text-sm text-muted">
                            Recent Queries
                        </h3>
                        <div className="space-y-2">
                            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer text-xs text-muted transition-colors truncate">
                                How does the re-ranking work?
                            </div>
                            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer text-xs text-muted transition-colors truncate">
                                Explain the agentic flow.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col glass rounded-3xl overflow-hidden border-border/50 shadow-2xl relative">
                    <div className="p-4 border-b border-border/50 bg-zinc-900/30 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-accent" />
                            </div>
                            <div>
                                <h2 className="font-bold text-sm">Agentic Assistant</h2>
                                <p className="text-[10px] text-accent font-medium">Online • Scalable RAG v2.0</p>
                            </div>
                        </div>
                        <div className="sm:hidden">
                            <label className="p-2 rounded-lg glass cursor-pointer block">
                                <Upload className="w-4 h-4" />
                                <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
                            </label>
                        </div>
                    </div>

                    <ChatInterface />

                    {/* Background decoration */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -z-10 pointer-events-none" />
                </div>
            </main>
        </div>
    );
}
