"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, Zap, Database, Search, Shield } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-32 overflow-hidden bg-background">
            {/* Ambient Glows */}
            <div className="glow-accent top-[-10%] left-[-10%]" />
            <div className="glow-accent bottom-[-10%] right-[-10%]" />

            <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="tag-premium mb-10 inline-flex items-center gap-2"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Scale <span className="text-xl leading-none font-sans italic">∞</span> Deploy
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h1-hero mb-8"
                >
                    Enterprise Search at<br /><span className="text-green-500">Infinite Scale.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-normal max-w-2xl mx-auto mb-12 text-zinc-400 text-lg"
                >
                    ScaleRAG transforms millions of unstructured documents into
                    high-precision knowledge. Built for low-latency retrieval,
                    agentic reasoning, and enterprise-grade security.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-5"
                >
                    <Link href="/chat" className="btn-primary group">
                        Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link href="https://github.com/bishalbashyal" target="_blank" className="btn-secondary">
                        <Github className="w-5 h-5" /> View on GitHub
                    </Link>
                </motion.div>

                {/* Architecture Animation Visual */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-28 relative w-full max-w-5xl mx-auto px-4"
                >
                    <div className="glass p-2 overflow-hidden bg-white/[0.01]">
                        <div className="bg-black/80 rounded-[18px] overflow-hidden border border-white/5 shadow-2xl">
                            <div className="bg-zinc-900/40 px-5 py-4 border-b border-white/5 flex items-center justify-between">
                                <div className="flex gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/20" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/20" />
                                </div>
                                <div className="text-[11px] text-zinc-500 font-mono tracking-wider">
                                    npx @scalerag/cli@latest
                                </div>
                                <div className="w-10" /> {/* Spacer */}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 h-[400px]">
                                {/* Feature List */}
                                <div className="p-8 border-r border-white/5 hidden lg:flex flex-col gap-6 text-left">
                                    {[
                                        { icon: Search, label: "Semantic Retrieval" },
                                        { icon: Shield, label: "Private & Secure" },
                                        { icon: Database, label: "Vector Indexing" },
                                        { icon: Zap, label: "Sub-second Latency" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 group cursor-default">
                                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-green-500/10 transition-colors">
                                                <item.icon className="w-5 h-5 text-zinc-400 group-hover:text-green-500 transition-colors" />
                                            </div>
                                            <span className="text-sm font-semibold text-zinc-300 group-hover:text-white transition-colors">{item.label}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Central Animation */}
                                <div className="lg:col-span-2 relative bg-zinc-950/50 p-10 flex items-center justify-center overflow-hidden">
                                    {/* Animated Grid */}
                                    <div className="absolute inset-0 opacity-[0.03]"
                                        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}
                                    />

                                    <div className="relative w-full h-full flex items-center justify-center">
                                        {/* Core Node */}
                                        <motion.div
                                            animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 20px rgba(34, 197, 94, 0)", "0 0 40px rgba(34, 197, 94, 0.2)", "0 0 20px rgba(34, 197, 94, 0)"] }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="w-24 h-24 rounded-3xl bg-green-500/10 border border-green-500/30 flex items-center justify-center z-10"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                                                <Zap className="w-6 h-6 text-black fill-current" />
                                            </div>
                                        </motion.div>

                                        {/* Floating Nodes */}
                                        {[...Array(6)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                className="absolute w-3 h-3 rounded-full bg-green-500/40"
                                                animate={{
                                                    x: [0, Math.cos(i * 60 * Math.PI / 180) * 120],
                                                    y: [0, Math.sin(i * 60 * Math.PI / 180) * 120],
                                                    opacity: [0, 1, 0],
                                                    scale: [0.5, 1, 0.5]
                                                }}
                                                transition={{
                                                    duration: 3,
                                                    repeat: Infinity,
                                                    delay: i * 0.5,
                                                    ease: "easeOut"
                                                }}
                                            />
                                        ))}

                                        {/* Connection Lines */}
                                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                                            {[...Array(6)].map((_, i) => (
                                                <line
                                                    key={i}
                                                    x1="50%" y1="50%"
                                                    x2={`${50 + Math.cos(i * 60 * Math.PI / 180) * 30}%`}
                                                    y2={`${50 + Math.sin(i * 60 * Math.PI / 180) * 30}%`}
                                                    stroke="#22c55e"
                                                    strokeWidth="1"
                                                />
                                            ))}
                                        </svg>

                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-green-500/5 rounded-full animate-[spin_20s_linear_infinite]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
