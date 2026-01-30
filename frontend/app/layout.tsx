import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-pjs",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scalable RAG | Enterprise AI Intelligence",
  description: "Next-gen Retrieval-Augmented Generation for enterprise-scale data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} font-sans antialiased bg-[#020617] text-[#f8fafc]`}
      >
        <div className="relative isolate min-h-screen">
          <div className="glow top-[-10%] left-[-10%]" />
          <div className="glow bottom-[-10%] right-[-10%]" />
          {children}
        </div>
      </body>
    </html>
  );
}
