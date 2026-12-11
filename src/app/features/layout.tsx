import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features — Accountable Memory, Modular Tiers & Connectors - Cortex",
  description:
    "Cortex is the open-source institutional memory layer for AI agents: Ed25519-signed evidence, bi-temporal beliefs, crypto-shred forgetting, modular Tiers A to D over one SQLite file, thirteen built-in connectors, a native MCP server, REST /v1/*, and TypeScript and Python SDKs.",
  path: "/features",
  image: "/Background_07.jpeg",
  imageAlt:
    "Cortex features — accountable memory, modular tiers, connectors, MCP, and SDKs for AI agents",
  ogTitle: "Features - Cortex",
  ogDescription:
    "Accountable institutional memory for AI agents. Signed evidence, bi-temporal beliefs, modular tiers, connectors, MCP, and SDKs — in one process over one SQLite file.",
  keywords: [
    "AI agent memory",
    "institutional memory",
    "knowledge graph",
    "Ed25519 provenance",
    "bi-temporal beliefs",
    "crypto-shred forgetting",
    "modular tiers",
    "SQLite knowledge graph",
    "MCP server",
    "agent connectors",
    "Apache-2.0",
    "self-hosted",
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
