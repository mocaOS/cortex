import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing - Cortex",
  description:
    "Simple, transparent pricing that scales with you. Start at $19/month for knowledge graph infrastructure with GraphRAG, hybrid search, and RAG Q&A.",
  openGraph: {
    title: "Pricing - Cortex",
    description:
      "Simple, transparent pricing that scales with you. Start at $19/month.",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
