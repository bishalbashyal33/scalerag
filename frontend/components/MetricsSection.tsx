"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldAlert, Zap, Search, History, Eye } from "lucide-react";

const metrics = [
    {
        id: "RGS",
        name: "Retrieval Grounding Score",
        desc: "Is the answer actually supported by the source chunks?",
        exec: "Determines if the AI is hallucinating or providing grounded answers.",
        icon: CheckCircle2,
        score: 72
    },
    {
        id: "CPS",
        name: "Context Precision Score",
        desc: "How much of the retrieved context was actually useful?",
        icon: Search,
        score: 45
    },
    {
        id: "KFI",
        name: "Knowledge Freshness Index",
        desc: "Is the AI relying on stale or outdated information?",
        icon: History,
        score: 89
    },
    {
        id: "PRS",
        name: "Permission Risk Score",
        desc: "Did the answer touch data restricted for this user?",
        icon: ShieldAlert,
        score: 95
    },
    {
        id: "RDV",
        name: "RAG Drift Velocity",
        desc: "Is the system getting better or worse over time?",
        icon: Zap,
        score: 12
    }
];

export default function MetricsSection() {
    return (
        <section className="section-padding relative overflow-hidden text-center">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-24 text-center max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="tag-premium mb-8 inline-flex items-center gap-2"
                    >
                        <Eye className="w-3 h-3" /> The Source of Truth
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h2-section mb-10 text-white"
                    >
                        Five signals that prove production readiness
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-body text-zinc-300"
                    >
                        Beyond basic accuracy. These metrics provide the technical and executive
                        clarity required to sign off on AI deployments.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                    {metrics.map((metric, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="card-premium group"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-green-500/20 transition-colors">
                                    <metric.icon className="w-5 h-5 text-zinc-400 group-hover:text-green-500 transition-colors" />
                                </div>
                                <div className="text-3xl font-bold text-white">{metric.score}%</div>
                            </div>

                            <div className="mb-8">
                                <div className="text-green-500 font-bold text-[11px] uppercase tracking-widest mb-2">{metric.id}</div>
                                <h3 className="text-white font-bold text-xl mb-3 tracking-tight">{metric.name}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed font-medium">{metric.desc}</p>
                            </div>

                            <div className="mt-auto pt-8 border-t border-white/5">
                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${metric.score}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                        className="h-full bg-green-500"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-gradient-to-br from-green-500/20 to-green-500/5 border border-green-500/20 rounded-3xl p-8 text-left flex flex-col shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 blur-3xl" />

                        <div className="mb-8 relative z-10">
                            <div className="p-4 rounded-2xl bg-green-500 flex items-center justify-center w-fit shadow-lg shadow-green-500/20">
                                <Zap className="w-6 h-6 text-[#020617] fill-current" />
                            </div>
                        </div>
                        <h3 className="text-white font-bold text-2xl mb-4 tracking-tight relative z-10">RAG Health Score™</h3>
                        <p className="text-zinc-200 text-sm leading-relaxed mb-10 relative z-10 font-medium opacity-90">
                            The weighted rollup of the 5 metrics that CEOs and VPs use to decide if a system is safe for customers.
                        </p>
                        <div className="mt-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 border border-green-500/30 text-green-400 text-[11px] font-bold tracking-widest uppercase w-fit relative z-10">
                            Ready for Deployment
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
