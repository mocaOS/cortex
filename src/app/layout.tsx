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
  metadataBase: new URL("https://cortex.so"),
  title: "Cortex - Institutional Memory for AI Agents",
  description:
    "Intelligence is everywhere. Memory is the moat. Cortex is the organizational memory layer that gives every AI agent genuine understanding of your business. Start free — no credit card required.",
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
    title: "Cortex - Institutional Memory for AI Agents",
    description:
      "Your competitors are building AI tools. You\u2019re building an AI that actually knows your business. Cortex is organizational memory for AI agents.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cortex",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortex - Institutional Memory for AI Agents",
    description:
      "Your competitors are building AI tools. You\u2019re building an AI that actually knows your business. Cortex is organizational memory for AI agents.",
    images: ["/og-image.png"],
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
