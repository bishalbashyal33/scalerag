"use client";

import { motion } from "framer-motion";

const problems = [
    {
        title: "The Performance Trap",
        description: "Your RAG pipeline worked flawlessly with 10 test documents. It is failing at 10,000. Contextual noise and retrieval drift are invisible until they hit your users.",
    },
    {
        title: "The Governance Gap",
        description: "Do you know if your LLM is currently retrieving internal-only payroll data for unauthorized users? Without identity-aware retrieval, your AI is a liability.",
    },
    {
        title: "The Compliance Risk",
        description: "Can you prove to your board that your AI isn't hallucinating 15% of its answers? Silent hallucinations are the reason enterprise projects never leave beta.",
    }
];

export default function FeatureGrid() {
    return (
        <section id="features" className="section-padding relative overflow-hidden">
            {/* Subtle Gradient Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-24 text-center max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="tag-premium mb-8"
                    >
                        The Reality of Scaling RAG
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h2-section mb-10 text-white"
                    >
                        The Demo-to-Prod Wall is real
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-body text-zinc-300"
                    >
                        Building a RAG demo takes a weekend. Building a production-grade system that
                        Fortune 500 companies can trust takes ScaleRAG.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {problems.map((prob, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="card-premium group"
                        >
                            <span className="text-green-500 font-mono text-xs block mb-8 font-bold opacity-70 group-hover:opacity-100 transition-opacity">
                                0{index + 1}
                            </span>
                            <h3 className="mb-6 text-white font-bold text-2xl tracking-tight">
                                {prob.title}
                            </h3>
                            <p className="text-zinc-400 text-base leading-relaxed font-medium">
                                {prob.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
