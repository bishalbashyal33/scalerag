"use client";

import { motion } from "framer-motion";
import { Search, Zap, Shield, Cpu, Database, Layers } from "lucide-react";

const features = [
    {
        title: "Hybrid RAG Engine",
        description: "Seamlessly integrates vector embeddings with traditional keyword search for 99.9% accuracy.",
        icon: Search,
    },
    {
        title: "Agentic Verification",
        description: "Built-in reasoning loops that cross-verify every response against your source data.",
        icon: Cpu,
    },
    {
        title: "Elastic Knowledge Base",
        description: "Directly syncs with your data pipelines, scaling from thousands to millions of entries.",
        icon: Layers,
    },
    {
        title: "Encrypted at Rest",
        description: "Enterprise-grade isolation and end-to-end encryption for all your sensitive documents.",
        icon: Shield,
    },
    {
        title: "Semantic Cache",
        description: "Ultra-fast response times for frequent queries, reducing compute costs by up to 80%.",
        icon: Database,
    },
    {
        title: "Instant Integration",
        description: "Deploy in minutes with our high-level SDK or raw API endpoints. Zero friction.",
        icon: Zap,
    },
];

export default function FeatureGrid() {
    return (
        <section id="features" className="py-24 bg-black relative overflow-hidden">
            {/* Subtle glow background */}
            <div className="glow-accent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 scale-150" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-green-500 font-bold text-xs tracking-widest uppercase mb-4"
                    >
                        Capabilities
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6"
                    >
                        Powering Intelligent Retrieval
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-500 max-w-2xl mx-auto text-lg"
                    >
                        Designed for startups that demand speed and enterprises that require reliability.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass group p-8 border-white/5 hover:border-green-500/20 transition-all duration-500 hover:bg-white/[0.03]"
                        >
                            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                <feature.icon className="w-6 h-6 text-green-500" />
                            </div>
                            <h3 className="mb-3 text-white font-bold text-xl tracking-tight">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
