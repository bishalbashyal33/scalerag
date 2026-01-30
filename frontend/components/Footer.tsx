"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Zap, Globe, Shield } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-20 border-t border-white/5 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
                    <div className="max-w-sm">
                        <Link href="/" className="flex items-center gap-3 mb-6 group">
                            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20 transition-all group-hover:scale-110">
                                <Zap className="w-4 h-4 text-black fill-current" />
                            </div>
                            <span className="text-xl font-black text-white tracking-tighter">ScaleRAG</span>
                        </Link>
                        <p className="text-sm leading-relaxed text-zinc-500 mb-8">
                            Empowering developers with production-ready RAG infrastructure.
                            Built for intelligence at every scale.
                        </p>
                        <div className="flex gap-3">
                            {[Github, Twitter, Linkedin].map((Icon, i) => (
                                <Link key={i} href="#" className="w-9 h-9 rounded-lg glass border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1">
                                    <Icon className="w-4 h-4 text-zinc-400 hover:text-white" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-10 text-sm font-medium">
                        <Link href="#features" className="text-zinc-500 hover:text-white transition-colors">Features</Link>
                        <Link href="#architecture" className="text-zinc-500 hover:text-white transition-colors">Architecture</Link>
                        <Link href="/docs" className="text-zinc-500 hover:text-white transition-colors">Documentation</Link>
                        <Link href="/privacy" className="text-zinc-500 hover:text-white transition-colors">Privacy</Link>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs text-zinc-600">© 2026 ScaleRAG Engine. All rights reserved.</p>

                    <div className="flex items-center gap-6 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
                        <div className="flex items-center gap-2">
                            <Shield className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-[9px] font-bold tracking-widest uppercase">SOC2 TYPE II</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-[9px] font-bold tracking-widest uppercase">GLOBAL SCALE</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
