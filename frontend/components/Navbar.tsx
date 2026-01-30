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
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-scrolled py-3" : "py-8"}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20 transition-all group-hover:scale-110 group-hover:rotate-12">
                        <Zap className="w-5 h-5 text-black fill-current" />
                    </div>
                    <span className="text-2xl font-black text-white tracking-tighter hover:text-green-500 transition-colors">
                        Scale<span className="text-green-500">RAG</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-10 text-sm font-medium text-zinc-400">
                    <Link href="#features" className="hover:text-white transition-colors">Features</Link>
                    <Link href="#architecture" className="hover:text-white transition-colors">Architecture</Link>
                    <Link href="#docs" className="hover:text-white transition-colors">Docs</Link>
                    <Link href="https://github.com/bishalbashyal" target="_blank" className="hover:text-white transition-colors group">
                        <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </Link>
                </div>

                <div className="flex items-center gap-6">
                    <Link href="/chat" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        Sign In
                    </Link>
                    <Link
                        href="/chat"
                        className="px-6 py-2.5 rounded-xl bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
}
