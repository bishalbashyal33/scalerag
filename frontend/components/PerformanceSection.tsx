"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Activity, Lock, Fingerprint } from "lucide-react";

export default function PerformanceSection() {
    return (
        <section className="py-40 bg-[#020617] relative overflow-hidden text-center border-t border-white/5">
            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="label-small mb-4">The Infrastructure Standard</div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="h2-section mb-8 text-white"
                    >
                        Mission Critical <span className="text-green-500">Rigor</span>
                    </motion.h2>
                    <p className="text-body text-zinc-300 max-w-2xl mx-auto">
                        ScaleRAG isn't just fast. It's safe. We provide the governance layers
                        required for enterprise deployment in regulated industries.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {[
                        { label: "Identity Isolation", value: "Level 4", icon: Fingerprint, sub: "Role-Based Retrieval Access" },
                        { label: "Hallucination Rate", value: "< 0.1%", icon: ShieldCheck, sub: "Agentic Verification Loops" },
                        { label: "Data Residency", value: "Global", icon: Lock, sub: "VPC-Native Deployment" },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 rounded-[32px] bg-white/[0.02] border border-white/5 relative group hover:bg-[#111827] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                                <stat.icon className="w-6 h-6 text-green-500" />
                            </div>
                            <div className="text-[10px] font-bold text-zinc-500 mb-2">{stat.label}</div>
                            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                            <div className="text-xs text-zinc-600 font-medium">{stat.sub}</div>

                            <div className="absolute inset-x-0 bottom-0 h-1 bg-green-500/0 group-hover:bg-green-500/20 transition-all rounded-b-[32px]" />
                        </motion.div>
                    ))}
                </div>

                <div className="inline-flex items-center gap-6 px-8 py-4 rounded-2xl bg-white/[0.01] border border-white/5 opacity-50">
                    <Activity className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-mono text-zinc-500 tracking-widest">Continuous Governance Monitoring Active</span>
                </div>
            </div>
        </section>
    );
}
