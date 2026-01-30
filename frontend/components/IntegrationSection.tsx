"use client";

import { motion } from "framer-motion";
import { FileText, Database, Globe, MessageSquare, Zap, Share2 } from "lucide-react";

const sources = [
    { icon: FileText, label: "PDFs & Docs", x: -150, y: -80 },
    { icon: Database, label: "SQL/NoSQL", x: 150, y: -80 },
    { icon: Globe, label: "Web Scrapes", x: -150, y: 80 },
    { icon: Share2, label: "API Streams", x: 150, y: 80 },
];

export default function IntegrationSection() {
    return (
        <section className="py-40 bg-zinc-950 relative overflow-hidden">
            <div className="glow-accent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1 text-left">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold uppercase tracking-wider mb-6"
                        >
                            <Share2 className="w-3 h-3" /> Integrations
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-8 max-w-md">
                            Connect Your Entire <span className="text-green-500">Knowledge Stack.</span>
                        </h2>
                        <p className="text-zinc-400 text-lg mb-10 max-w-sm leading-relaxed">
                            ScaleRAG natively supports hundreds of data connectors, automatically indexing your documents as they change.
                        </p>

                        <div className="space-y-4">
                            {["Real-time synchronization", "Auto-schema detection", "Multi-modal support"].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-3 text-zinc-300 font-medium"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    {item}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 relative h-[500px] w-full flex items-center justify-center">
                        {/* Central Hub */}
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="w-32 h-32 rounded-3xl bg-green-500/10 border border-green-500/30 flex items-center justify-center relative z-20 shadow-[0_0_50px_rgba(34,197,94,0.2)]"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-green-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                                <Zap className="w-8 h-8 text-black fill-current" />
                            </div>

                            {/* Scanning Rings */}
                            <div className="absolute inset-0 rounded-3xl border border-green-500/20 animate-ping opacity-20" />
                        </motion.div>

                        {/* Floating Sources */}
                        {sources.map((src, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.2, type: "spring" }}
                                style={{ left: `calc(50% + ${src.x}px)`, top: `calc(50% + ${src.y}px)` }}
                                className="absolute -translate-x-1/2 -translate-y-1/2 w-28 h-28 glass bg-white/[0.02] flex flex-col items-center justify-center gap-2 group cursor-default"
                            >
                                <src.icon className="w-8 h-8 text-zinc-400 group-hover:text-green-500 transition-colors" />
                                <span className="text-[10px] font-bold text-zinc-500 group-hover:text-zinc-200 uppercase tracking-widest">{src.label}</span>

                                {/* Animated Line to Hub */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" style={{ width: 300, height: 300, left: -src.x / 2, top: -src.y / 2 }}>
                                    <motion.line
                                        x1={src.x + 150} y1={src.y + 150}
                                        x2={150} y2={150}
                                        stroke="rgba(34, 197, 94, 0.2)"
                                        strokeWidth="1"
                                        strokeDasharray="4 4"
                                        animate={{ strokeDashoffset: [0, -20] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    />
                                </svg>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
