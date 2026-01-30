import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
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
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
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
