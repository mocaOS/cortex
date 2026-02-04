import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features - Cortex",
  description:
    "Explore Cortex features: GraphRAG entity extraction, hybrid search, RAG Q&A with citations, enterprise security, collections, and 60+ API endpoints.",
  openGraph: {
    title: "Features - Cortex",
    description:
      "Explore Cortex features: GraphRAG, hybrid search, RAG Q&A, and more.",
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
