import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";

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
  metadataBase: new URL("https://cortex.eco"),
  title: "Cortex — The Memory Layer for AI Agents",
  description:
    "The memory layer your agents are missing. Cortex is a shared knowledge graph your AI agents read, write, and reason over to genuinely understand your product’s world. Works with any model and harness. Start free — no credit card.",
  keywords: [
    "memory layer",
    "AI agent memory",
    "knowledge graph",
    "agent memory",
    "shared agent memory",
    "GraphRAG",
    "RAG",
    "knowledge graph for AI",
    "AI agents",
    "agent knowledge base",
    "LLM memory",
  ],
  authors: [{ name: "Cortex" }],
  openGraph: {
    title: "Cortex — The Memory Layer for AI Agents",
    description:
      "The memory layer your agents are missing. Cortex is a shared knowledge graph your agents read, write, and reason over \u2014 across any model and harness. Free to start.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/social-prev.jpg",
        width: 512,
        height: 512,
        type: "image/jpeg",
        alt: "Cortex — The Memory Layer for AI Agents",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Cortex — The Memory Layer for AI Agents",
    description:
      "The memory layer your agents are missing. Cortex is a shared knowledge graph your agents read, write, and reason over \u2014 across any model and harness. Free to start.",
    images: ["/social-prev.jpg"],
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
        <OrganizationJsonLd />
        <WebSiteJsonLd />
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
