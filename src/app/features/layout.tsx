import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features — Knowledge Graph & Agent Memory - Cortex",
  description:
    "The memory layer for AI agents: a shared knowledge graph, hybrid search, natural-language Q&A with citations, persistent conversation memory, a bi-directional skill system, pay-per-query monetization, an app ecosystem, and 100+ API endpoints plus a native MCP server.",
  path: "/features",
  image: "/Background_07.jpeg",
  imageAlt:
    "Cortex features — knowledge graph, hybrid search, cited Q&A, and a growing app ecosystem for AI agents",
  ogTitle: "Features - Cortex",
  ogDescription:
    "The infrastructure behind agents that actually know. Knowledge graphs, hybrid search, and a growing app ecosystem.",
  keywords: [
    "AI agent features",
    "knowledge graph",
    "hybrid search",
    "GraphRAG",
    "RAG with citations",
    "agent skill system",
    "knowledge graph API",
    "conversation memory",
    "MCP server",
    "monetize knowledge base",
    "x402",
  ],
});

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Features", url: "https://cortex.eco/features" },
        ]}
      />
      {children}
    </>
  );
}
