import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { RYBBIT_ENABLED, RYBBIT_SITE_ID } from "@/lib/rybbit";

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
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Cortex" }],
  creator: "Cortex",
  publisher: "Museum of Crypto Art",
  applicationName: "Cortex",
  category: "technology",
  ...pageMetadata({
    title: "Cortex — Institutional Memory for the Agentic Era",
    description:
      "Cortex is institutional memory for the agentic era — a living knowledge graph built from your organization’s documents that every agent, app, and teammate can read, write, and reason over. Works with any model and harness. Start free — no credit card.",
    path: "/",
    image: "/background_01.jpg",
    imageAlt:
      "Cortex — institutional memory for the agentic era: a shared knowledge graph every agent, app, and teammate can draw on",
    keywords: [
      "institutional memory",
      "organizational memory",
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
      "open source knowledge graph",
      "self-hosted agent memory",
      "MCP server",
    ],
    ogTitle: "Cortex — Institutional Memory for the Agentic Era",
    ogDescription:
      "A living knowledge graph built from your organization\u2019s documents that every agent, app, and teammate can read, write, and reason over \u2014 across any model and harness. Free to start.",
  }),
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
        {/* Floating Ask Cortex support chat (hidden on /ask, its fullscreen home) */}
        <ChatWidget />
        {/* Subtle noise texture overlay */}
        <div
          className="pointer-events-none fixed inset-0 z-50 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Rybbit analytics — same-origin via next.config rewrites (ad-blocker
            resistant); auto-tracks App Router route changes. */}
        {RYBBIT_ENABLED && (
          <Script
            src="/api/script.js"
            data-site-id={RYBBIT_SITE_ID}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
