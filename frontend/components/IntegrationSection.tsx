"use client";

import { motion } from "framer-motion";
import { Database, Zap, Share2, Layers, Cpu, Globe } from "lucide-react";

const integrations = [
    { icon: Database, name: "Pinecone / Weaviate / Milvus" },
    { icon: Cpu, name: "OpenAI / Claude / Llama 3" },
    { icon: Layers, name: "LangChain / LlamaIndex" },
    { icon: Globe, name: "Custom Python/TS Stacks" }
];

export default function IntegrationSection() {
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Subtle Gradient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
                    <div className="flex-1 text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="tag-premium mb-8"
                        >
                            <Share2 className="w-3 h-3" /> Technical Compatibility
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h2-section mb-10 text-balance text-white"
                        >
                            Built for the messy enterprise reality
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-body mb-12 text-zinc-300"
                        >
                            ScaleRAG doesn't require a pipeline rewrite. We sit passively above your existing
                            vector databases and LLMs to provide a unified source of truth for your AI's health.
                        </motion.p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {integrations.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 text-white shadow-sm hover:bg-white/10 transition-all group"
                                >
                                    <div className="p-2.5 rounded-xl bg-white/5 group-hover:bg-green-500/20 transition-colors">
                                        <item.icon className="w-4 h-4 text-zinc-400 group-hover:text-green-500 transition-colors" />
                                    </div>
                                    <span className="text-sm font-bold tracking-tight">{item.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 relative flex items-center justify-center">
                        <div className="relative w-full max-w-md aspect-square rounded-[3rem] border border-white/10 bg-black/40 p-12 overflow-hidden shadow-2xl backdrop-blur-sm">
                            {/* Central Hub */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{
                                        boxShadow: ["0 0 20px rgba(34, 197, 94, 0.05)", "0 0 60px rgba(34, 197, 94, 0.15)", "0 0 20px rgba(34, 197, 94, 0.05)"]
                                    }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-28 h-28 rounded-[2rem] bg-white/5 border border-green-500/10 flex items-center justify-center relative z-20"
                                >
                                    <Zap className="w-10 h-10 text-green-500" />
                                </motion.div>
                            </div>

                            {/* Orbiting Elements - Minimalist */}
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
                                    style={{ width: `${220 + i * 80}px`, height: `${220 + i * 80}px` }}
                                >
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-400 border border-black" />
                                </motion.div>
                            ))}

                            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.4em]">
                                Unified Control Plane
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
