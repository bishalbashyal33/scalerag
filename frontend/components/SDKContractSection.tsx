"use client";

import { motion } from "framer-motion";
import { Shield, Fingerprint, Activity, Terminal } from "lucide-react";

export default function SDKContractSection() {
    const jsonExample = {
        "query": "What is our Q4 payroll data?",
        "retrieved_chunks": [
            {
                "doc_id": "payroll_v4",
                "chunk_id": "c12",
                "text": "...",
                "metadata": {
                    "source": "confluence",
                    "permissions": ["finance", "exec"]
                }
            }
        ],
        "answer": "...",
        "latency_ms": 842
    };

    return (
        <section className="section-padding relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
                    <div className="text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="tag-premium mb-8"
                        >
                            <Terminal className="w-3 h-3" /> The Observer SDK
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h2-section mb-10 text-white"
                        >
                            Observe before <br />you control
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-body mb-12 text-zinc-300"
                        >
                            No rewrites. No framework lock-in. ScaleRAG sits passively alongside your existing stack,
                            listening to three interception points: Query, Chunks, and Answer.
                        </motion.p>

                        <div className="space-y-10">
                            {[
                                { title: "Minimal Interception", desc: "One JSON event. No blocking decisions.", icon: Activity },
                                { title: "Permission Syncing", desc: "Automatically cross-checks chunk metadata.", icon: Shield },
                                { title: "Identity Aware", desc: "Know which user accessed which document.", icon: Fingerprint }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex items-start gap-6 group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors border border-white/5">
                                        <item.icon className="w-5 h-5 text-zinc-400 group-hover:text-green-500 transition-colors" />
                                    </div>
                                    <div>
                                        <div className="text-white font-bold text-base mb-1">{item.title}</div>
                                        <div className="text-zinc-400 text-sm font-medium">{item.desc}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="bg-black/40 border border-white/10 p-10 rounded-[2.5rem] shadow-2xl font-mono text-sm overflow-hidden backdrop-blur-sm"
                        >
                            <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
                                <div className="flex gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                                </div>
                                <span className="ml-4 label-small">Observer_Payload.json</span>
                            </div>
                            <pre className="text-zinc-400 leading-relaxed scrollbar-hide overflow-x-auto">
                                <code className="text-green-500/80">
                                    {JSON.stringify(jsonExample, null, 2)}
                                </code>
                            </pre>
                        </motion.div>

                        {/* Subtle Glow */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />
                        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}
