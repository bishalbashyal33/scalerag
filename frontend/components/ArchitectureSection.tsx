"use client";

import { motion } from "framer-motion";
import { Server, Globe, Database, ArrowRight, Shield, Zap } from "lucide-react";

export default function ArchitectureSection() {
    return (
        <section id="architecture" className="relative py-40 bg-black overflow-hidden border-y border-white/5">
            {/* Background Decorations */}
            <div className="glow-accent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />
            <div className="absolute inset-0 opacity-[0.02]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-24 items-center">
                    <div className="flex-1 text-left">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold uppercase tracking-wider mb-6"
                        >
                            <Zap className="w-3 h-3" /> Architecture
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-8 text-left"
                        >
                            Built for<br />Modern Scale.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-normal mb-12 text-zinc-400 text-lg max-w-xl"
                        >
                            ScaleRAG's multi-stage architecture handles billions of tokens with sub-second latency,
                            ensuring your search scales with your ambition.
                        </motion.p>

                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { title: "Distributed Indexing", desc: "Horizontal scaling across multiple vector clusters.", icon: Server },
                                { title: "End-to-End Security", desc: "HIPAA and SOC2 ready data isolation at every layer.", icon: Shield },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    className="p-8 rounded-2xl bg-white/[0.03] border border-white/5 flex gap-6 items-start group hover:bg-white/[0.05] transition-colors"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0 group-hover:bg-green-500 group-hover:rotate-6 transition-all duration-500">
                                        <item.icon className="w-6 h-6 text-green-500 group-hover:text-black transition-colors duration-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-xl mb-2">{item.title}</h4>
                                        <p className="text-zinc-500 leading-relaxed text-sm">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 w-full relative min-h-[550px] flex items-center justify-center">
                        <div className="relative w-full h-full flex items-center justify-center scale-75 sm:scale-100">
                            {/* App Layer */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="w-56 h-56 glass flex flex-col items-center justify-center z-20 relative bg-black/40 shadow-[0_0_50px_rgba(34,197,94,0.1)] hover:shadow-[0_0_80px_rgba(34,197,94,0.2)] transition-shadow"
                            >
                                <div className="p-4 rounded-2xl bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)] mb-4">
                                    <Globe className="w-10 h-10 text-black" />
                                </div>
                                <span className="text-[11px] text-zinc-300 font-bold tracking-[0.2em] uppercase">APP LAYER</span>
                                <div className="absolute inset-0 rounded-[24px] border border-green-500/30 animate-pulse" />
                            </motion.div>

                            {/* Node 1: Retrieval - HIGHLIGHTED */}
                            <motion.div
                                animate={{ x: [-20, 0, -20], y: [10, -10, 10] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-0 left-[-40px] w-44 h-44 glass bg-green-500/5 flex flex-col items-center justify-center opacity-95 border-green-500/40 z-30 shadow-[0_0_40px_rgba(34,197,94,0.15)]"
                            >
                                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-3">
                                    <Server className="w-7 h-7 text-green-500" />
                                </div>
                                <span className="text-[10px] text-green-500 font-mono font-black tracking-widest uppercase">RETRIEVAL NODE</span>
                                <div className="absolute -top-2 -right-2 bg-green-500 text-black text-[8px] font-bold px-2 py-0.5 rounded-full shadow-lg">ACTIVE</div>
                            </motion.div>

                            {/* Node 2: Vector DB */}
                            <motion.div
                                animate={{ x: [20, 0, 20], y: [-10, 10, -10] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-0 right-[-40px] w-48 h-48 glass bg-black/60 flex flex-col items-center justify-center border-white/10 shadow-[0_0_40px_rgba(34,197,94,0.05)]"
                            >
                                <Database className="w-10 h-10 text-zinc-600 mb-3" />
                                <span className="text-[10px] text-zinc-500 font-mono font-bold tracking-widest uppercase">CLUSTER: VDB-1</span>
                            </motion.div>

                            {/* Animated SVG Connections */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-visible" viewBox="0 0 500 500">
                                <defs>
                                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
                                        <stop offset="50%" stopColor="#22c55e" stopOpacity="0.5" />
                                        <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <motion.path
                                    d="M250 250 L120 120"
                                    stroke="url(#lineGrad)"
                                    strokeWidth="3"
                                    fill="none"
                                    animate={{ strokeDasharray: ["0, 300", "300, 300"], strokeDashoffset: [0, -600] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                />
                                <motion.path
                                    d="M250 250 L380 380"
                                    stroke="url(#lineGrad)"
                                    strokeWidth="3"
                                    fill="none"
                                    animate={{ strokeDasharray: ["0, 300", "300, 300"], strokeDashoffset: [0, 600] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
