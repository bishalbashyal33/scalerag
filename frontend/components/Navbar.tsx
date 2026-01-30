"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Github, Zap } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass py-3 shadow-sm" : "py-6"}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center transition-all group-hover:scale-110 border border-white/10">
                        <Zap className="w-4 h-4 text-green-500 fill-current" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">
                        Scale<span className="text-green-500">RAG</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-[13px] font-semibold uppercase tracking-wider">
                    <Link href="#features" className="text-zinc-400 hover:text-white transition-colors">Features</Link>
                    <Link href="#architecture" className="text-zinc-400 hover:text-white transition-colors">Architecture</Link>
                    <Link href="#docs" className="text-zinc-400 hover:text-white transition-colors">Docs</Link>
                    <Link href="https://github.com/bishalbashyal" target="_blank" className="text-zinc-400 hover:text-white transition-colors">
                        <Github className="w-4 h-4" />
                    </Link>
                </div>

                <div className="flex items-center">
                    <Link
                        href="/chat"
                        className="btn-primary py-2.5 px-6 rounded-lg text-sm"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
}
