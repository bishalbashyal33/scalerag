"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
            {/* Background Decoration */}
            <div className="glow top-[10%] left-[10%] opacity-20" />
            <div className="glow bottom-[10%] right-[10%] opacity-10" />

            <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="tag-premium mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Enterprise-Grade Context Layer
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h1-hero mb-10 text-white"
                >
                    RAG for when it actually<br /><span className="text-green-500">IS mission critical</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-2xl mx-auto mb-14 text-body text-zinc-300"
                >
                    The unified observability and governance plane for production-grade AI.
                    Automate readiness check for technical documentation, specifications,
                    and institutional knowledge.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Link
                        href="/chat"
                        className="btn-primary group w-full sm:w-auto"
                    >
                        Run a Health Check
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="btn-secondary group w-full sm:w-auto">
                        <Play className="w-4 h-4 mr-2" />
                        Watch Video
                    </button>
                </motion.div>

                {/* Sub-context/Social Proof teaser */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mt-32 pt-16 border-t border-white/5"
                >
                    <p className="label-small mb-12">
                        Trusted by innovators and industry leaders
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale">
                        <span className="text-xl font-bold tracking-tighter text-white">IGS</span>
                        <span className="text-xl font-bold tracking-tighter text-white">SEVII</span>
                        <span className="text-xl font-bold tracking-tighter text-white">KLAROS</span>
                        <span className="text-xl font-bold tracking-tighter text-white">QUALCOMM</span>
                        <span className="text-xl font-bold tracking-tighter text-white">ADVANTE</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
