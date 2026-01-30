"use client";

import { motion } from "framer-motion";
import { Zap, Activity, BarChart3, TrendingUp } from "lucide-react";

export default function PerformanceSection() {
    return (
        <section className="py-40 bg-black relative overflow-hidden text-center">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] mask-radial-gradient"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 italic">
                        Scale <span className="text-green-500">∞</span> Beyond Limits
                    </h2>
                    <p className="text-zinc-500 text-xl max-w-2xl mx-auto leading-relaxed">
                        Say goodbye to retrieval bottlenecks. Our elastic compute engine automatically provisions shards as your data grows.
                    </p>
                </motion.div>

                {/* Animated Performance Visual */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {[
                        { label: "Query Speed", value: "42ms", icon: Zap, sub: "Avg. sub-second latency" },
                        { label: "Data Volume", value: "10B+", icon: Activity, sub: "Tokens indexed daily" },
                        { label: "Consistency", value: "99.9%", icon: BarChart3, sub: "Guaranteed uptime" },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 rounded-[32px] bg-white/[0.02] border border-white/5 relative group hover:bg-white/[0.04] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                                <stat.icon className="w-6 h-6 text-green-500" />
                            </div>
                            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">{stat.label}</div>
                            <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
                            <div className="text-xs text-zinc-600 font-medium">{stat.sub}</div>

                            {/* Animated Background Pulse */}
                            <div className="absolute inset-0 rounded-[32px] border border-green-500/0 group-hover:border-green-500/20 transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>

                {/* Horizontal Expansion Animation */}
                <div className="relative h-24 w-full max-w-2xl mx-auto flex items-center justify-between px-4 opacity-50">
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                height: [20, 40, 20],
                                backgroundColor: ["rgba(34, 197, 94, 0.1)", "rgba(34, 197, 94, 0.5)", "rgba(34, 197, 94, 0.1)"]
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                            className="w-1.5 rounded-full"
                        />
                    ))}
                    <div className="text-[10px] font-mono text-zinc-700 tracking-[0.5em] uppercase px-10">Elastic Expansion Active</div>
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                height: [20, 40, 20],
                                backgroundColor: ["rgba(34, 197, 94, 0.1)", "rgba(34, 197, 94, 0.5)", "rgba(34, 197, 94, 0.1)"]
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: (8 - i) * 0.15 }}
                            className="w-1.5 rounded-full"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
