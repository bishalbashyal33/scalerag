"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const narrativePoints = [
    {
        title: "The Problem",
        content: "Enterprises are deploying RAG systems without any way to prove they work safely at scale. The AI answers confidently, but nobody knows if retrieval is correct, if sensitive data is leaking, or if quality is silently degrading.",
    },
    {
        title: "The Solution",
        content: "ScaleRAG is the control plane for RAG systems. We don't help companies build RAG—we tell them when it's broken, why it's broken, and what to do next. We start with observability and earn trust.",
    },
    {
        title: "The Vision",
        content: "ScaleRAG becomes the system enterprises trust to decide: 'Can this AI answer this question for this user right now?' That's the control plane. We are the source of truth for AI quality.",
    }
];

export default function NarrativeSection() {
    return (
        <section className="section-padding relative overflow-hidden">
            <div className="max-w-3xl mx-auto px-6 relative z-10">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="tag-premium mb-8"
                    >
                        Founder Narrative
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h2-section text-white"
                    >
                        The Architecture of <span className="text-green-500">Trust</span>
                    </motion.h2>
                </div>

                <div className="space-y-32">
                    {narrativePoints.map((point, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-center"
                        >
                            <span className="label-small block mb-6">
                                {point.title}
                            </span>
                            <p className="text-xl md:text-2xl font-medium text-zinc-100 leading-relaxed tracking-tight max-w-2xl mx-auto">
                                {point.content}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-40 p-12 rounded-[2rem] bg-white/[0.03] border border-white/10 text-white flex flex-col items-center text-center gap-8 shadow-2xl backdrop-blur-md"
                >
                    <div className="max-w-xl">
                        <div className="text-2xl font-bold mb-4">"We sit above the stack."</div>
                        <div className="text-zinc-300 text-lg leading-relaxed font-medium">
                            Our moat compounds as we learn which retrieval strategies work across the industry.
                        </div>
                    </div>
                    <div className="flex items-center gap-4 pt-6 border-t border-white/10 w-full justify-center">
                        <div className="text-right">
                            <div className="label-small">Growth Velocity</div>
                            <div className="text-green-500 font-bold">Compounding Observability Moat</div>
                        </div>
                        <TrendingUp className="w-8 h-8 text-green-500" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
