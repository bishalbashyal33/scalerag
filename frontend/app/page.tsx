"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import ArchitectureSection from "@/components/ArchitectureSection";
import IntegrationSection from "@/components/IntegrationSection";
import PerformanceSection from "@/components/PerformanceSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-green-500/30">
      <Navbar />

      <div className="bg-background">
        <Hero />
      </div>

      <div className="bg-black">
        <FeatureGrid />
      </div>

      <div className="bg-background">
        <ArchitectureSection />
      </div>

      <div className="bg-zinc-950">
        <IntegrationSection />
      </div>

      <div className="bg-black">
        <PerformanceSection />
      </div>

      <Footer />
    </main>
  );
}
