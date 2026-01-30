"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Zap, Globe, Shield, Terminal } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-24 border-t border-white/5 bg-[#020617] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
                    <div className="max-w-sm">
                        <Link href="/" className="flex items-center gap-3 mb-8 group">
                            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center transition-all group-hover:scale-110">
                                <Zap className="w-4 h-4 text-black fill-current" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">ScaleRAG</span>
                        </Link>
                        <p className="text-zinc-300 text-sm mb-8 leading-relaxed font-medium">
                            ScaleRAG is the observability and control plane for enterprise AI.
                            We automate production-readiness, governance, and compliance for
                            mission-critical RAG systems.
                        </p>
                        <div className="flex gap-3">
                            {[Github, Twitter, Linkedin].map((Icon, i) => (
                                <Link key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1">
                                    <Icon className="w-4 h-4 text-zinc-400 hover:text-white" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
                        <div className="flex flex-col gap-4">
                            <div className="label-small mb-2">Product</div>
                            <Link href="#features" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">The Health Check</Link>
                            <Link href="#inspector" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">The Inspector</Link>
                            <Link href="#report" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">Readiness Report</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="label-small mb-2">Governance</div>
                            <Link href="#" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">Security Grade</Link>
                            <Link href="#" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">Identity Isolation</Link>
                            <Link href="#" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">Compliance PDF</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="label-small mb-2">Company</div>
                            <Link href="#" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">About</Link>
                            <Link href="#" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">Status</Link>
                            <Link href="#" className="text-sm text-zinc-400 hover:text-green-500 transition-colors">Developer SDK</Link>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px]">
                    <div className="flex items-center gap-4 font-mono text-zinc-600">
                        <p className="tracking-widest">© 2026 ScaleRAG Engine</p>
                        <div className="h-1 w-1 rounded-full bg-zinc-800" />
                        <Link href="/privacy" className="tracking-widest hover:text-green-500 transition-colors">Privacy Policy</Link>
                    </div>

                    <div className="flex items-center gap-8 opacity-40 hover:opacity-100 transition-opacity">
                        <div className="flex items-center gap-2">
                            <Shield className="w-3 h-3 text-green-500" />
                            <span className="font-bold tracking-[0.2em] text-white">SOC2 TYPE-II</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Terminal className="w-3 h-3 text-green-500" />
                            <span className="font-bold tracking-[0.2em] text-white">VPC NATIVE</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
