"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NarrativeSection from "@/components/NarrativeSection";
import FeatureGrid from "@/components/FeatureGrid";
import ArchitectureSection from "@/components/ArchitectureSection";
import SDKContractSection from "@/components/SDKContractSection";
import MetricsSection from "@/components/MetricsSection";
import HealthReportSection from "@/components/HealthReportSection";
import IntegrationSection from "@/components/IntegrationSection";
import PerformanceSection from "@/components/PerformanceSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-green-500/30 bg-[#020617]">
      <Navbar />

      <Hero />
      <NarrativeSection />
      <FeatureGrid />
      <ArchitectureSection />
      <SDKContractSection />
      <MetricsSection />
      <HealthReportSection />
      <IntegrationSection />
      <PerformanceSection />

      <Footer />
    </main>
  );
}
