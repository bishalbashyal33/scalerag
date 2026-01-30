"use client";

import { motion } from "framer-motion";
import { FileText, ArrowRight, Shield, AlertTriangle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function HealthReportSection() {
    return (
        <section id="report" className="section-padding relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
                    <div className="text-left text-balance">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="tag-premium mb-8"
                        >
                            The Management Artifact
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h2-section mb-10 text-white"
                        >
                            Get your Deployment Readiness Report in 5 minutes
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-body mb-12 text-zinc-300"
                        >
                            Stop debating AI safety in meetings. ScaleRAG generates executive-ready PDF artifacts
                            that identify failure modes, quantify risk, and provide a clear prescription for
                            production readiness.
                        </motion.p>

                        <div className="space-y-8 mb-14">
                            {[
                                "Connect your data or upload a query log.",
                                "Our 'Inspector' analyzes retrieval health and permission drift.",
                                "Receive an executive-ready PDF identifying your top 5 failure modes."
                            ].map((text, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex items-center gap-5 group"
                                >
                                    <div className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-green-500/20 flex items-center justify-center shrink-0 transition-colors">
                                        <span className="text-[10px] font-bold text-zinc-400 group-hover:text-green-500 transition-colors">{i + 1}</span>
                                    </div>
                                    <span className="text-zinc-400 text-sm md:text-base font-medium transition-colors group-hover:text-white">{text}</span>
                                </motion.div>
                            ))}
                        </div>

                        <Link href="/chat" className="btn-primary group">
                            Get Started for Free <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="relative">
                        {/* Report Pages Mockup - Premium Editorial Style */}
                        <div className="flex flex-col gap-6 scale-90 md:scale-100 origin-right">
                            {/* Page 1: Dashboard */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="bg-white p-10 rounded-[2rem] shadow-xl border border-white/10 relative z-30"
                            >
                                <div className="flex items-center justify-between mb-10 border-b border-zinc-100 pb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-green-50 rounded-lg">
                                            <FileText className="w-4 h-4 text-green-600" />
                                        </div>
                                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Readiness Dashboard</span>
                                    </div>
                                    <div className="text-[10px] font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full uppercase tracking-widest">At Risk</div>
                                </div>
                                <div className="flex items-start justify-between gap-12">
                                    <div className="text-left flex-1">
                                        <div className="text-5xl font-bold text-[#03030c] mb-3 tracking-tighter">62<span className="text-2xl text-zinc-300">/100</span></div>
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.1em] mb-6">Confidence Score</div>
                                        <p className="text-[13px] text-zinc-500 leading-relaxed font-medium">
                                            System is prone to "Polite Hallucinations" in 18% of tested queries. High Contextual Noise detected in Technical Manuals.
                                        </p>
                                    </div>
                                    <div className="relative w-28 h-28 flex items-center justify-center">
                                        <svg className="w-full h-full -rotate-90">
                                            <circle cx="56" cy="56" r="50" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-zinc-50" />
                                            <circle cx="56" cy="56" r="50" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="314" strokeDashoffset="120" className="text-green-500" />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center font-bold text-[#03030c]">62%</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Page 2: Risk Map */}
                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className="bg-white p-8 rounded-[2rem] shadow-lg border border-white/10 ml-12 relative z-20"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Risk Assessment</span>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { label: "Data Leakage", status: "Moderate", color: "text-amber-500", icon: Shield, bg: "bg-amber-50" },
                                        { label: "Hallucination Rate", status: "Critical", color: "text-red-500", icon: AlertTriangle, bg: "bg-red-50" },
                                        { label: "Freshness", status: "Stable", color: "text-green-500", icon: CheckCircle2, bg: "bg-green-50" }
                                    ].map((risk, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 border border-zinc-100/50">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-lg ${risk.bg}`}>
                                                    <risk.icon className={`w-3.5 h-3.5 ${risk.color}`} />
                                                </div>
                                                <span className="text-sm font-bold text-[#03030c]">{risk.label}</span>
                                            </div>
                                            <span className={`text-[10px] font-bold uppercase tracking-widest ${risk.color}`}>{risk.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        {/* Decoration */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}
