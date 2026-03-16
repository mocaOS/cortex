import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cortex - The Intelligence Ecosystem for Knowledge & Memory",
  description:
    "The intelligence ecosystem for AI. A knowledge graph at the core, with a growing library of apps to ingest, connect, and act on your knowledge. Starting at $19/month.",
  keywords: [
    "knowledge graph",
    "AI memory",
    "RAG",
    "GraphRAG",
    "intelligence ecosystem",
    "AI apps",
    "knowledge ecosystem",
    "knowledge base",
    "AI agents",
    "long-term memory",
  ],
  authors: [{ name: "Cortex" }],
  openGraph: {
    title: "Cortex - The Intelligence Ecosystem for Knowledge & Memory",
    description:
      "A knowledge graph at the core. A growing library of apps around it. Ingest, connect, and act on everything your team knows.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortex - The Intelligence Ecosystem for Knowledge & Memory",
    description:
      "A knowledge graph at the core. A growing library of apps around it. Ingest, connect, and act on everything your team knows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <div className="relative min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        {/* Subtle noise texture overlay */}
        <div
          className="pointer-events-none fixed inset-0 z-50 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </body>
    </html>
  );
}
