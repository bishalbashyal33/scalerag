"use client";

import { motion } from "framer-motion";
import { Search, Shield, Zap, CheckCircle2, FileSearch, Lock } from "lucide-react";

const steps = [
    {
        title: "Observe",
        headline: "One Line of Code for Total Visibility",
        description: "ScaleRAG acts as a lightweight observer. Integrate in seconds via our SDK to capture every query, retrieved context, and model output without adding latency.",
        icon: Zap,
        sub: "Works with LangChain, LlamaIndex, or custom stacks"
    },
    {
        title: "Measure",
        headline: "A Unified Deployment Readiness Score",
        description: "Our Inspector engine analyzes grounding, context relevance, and permission drift. Get a real-time score that determines if your AI is safe for customers.",
        icon: FileSearch,
        sub: "Precision • Faithfulness • Compliance"
    },
    {
        title: "Enforce",
        headline: "Identity-Aware Control Plane",
        description: "Automatically block unsafe generations or low-confidence responses before they reach your users. Ensure zero 'Privilege Escalation' in every session.",
        icon: Lock,
        sub: "Global Guardrails & Permission Syncing"
    }
];

export default function ArchitectureSection() {
    return (
        <section id="inspector" className="relative py-40 bg-[#020617] overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="tag-premium mb-6"
                    >
                        The Inspector
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="h2-section text-white"
                    >
                        Continuous QA for the<br /><span className="text-green-500">Agentic Era</span>
                    </motion.h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[31px] md:left-[50%] top-0 bottom-0 w-px bg-white/5 -translate-x-1/2" />

                    <div className="space-y-32">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 text-left relative`}
                            >
                                {/* Center Icon */}
                                <div className="absolute left-[31px] md:left-[50%] top-0 md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-[#0f172a] border border-white/10 flex items-center justify-center z-10 shadow-2xl backdrop-blur-xl">
                                    <step.icon className="w-6 h-6 text-green-500" />
                                </div>

                                <div className="flex-1 md:w-1/2 pl-16 md:pl-0">
                                    <div className={i % 2 === 0 ? "md:text-right" : "md:text-left"}>
                                        <div className="text-green-500 font-bold text-xs mb-4 uppercase tracking-widest">{step.title}</div>
                                        <h3 className="text-3xl font-bold text-white mb-6 leading-tight tracking-tight">{step.headline}</h3>
                                        <p className="text-body text-zinc-300 mb-6">{step.description}</p>
                                        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                                            <CheckCircle2 className="w-4 h-4 text-green-500" /> {step.sub}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 md:w-1/2 hidden md:block">
                                    <div className="w-full aspect-video rounded-[2rem] bg-white/[0.02] border border-white/5 flex items-center justify-center relative group overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <div className="text-zinc-500 font-mono text-[10px] tracking-[0.3em] font-bold uppercase">Protocol_Module_{i + 1}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
