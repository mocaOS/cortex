import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features - Cortex",
  description:
    "Cortex gives AI agents institutional memory: knowledge graphs, hybrid search, natural-language Q&A, enterprise security, collections, an app ecosystem, and 60+ API endpoints.",
  openGraph: {
    title: "Features - Cortex",
    description:
      "The infrastructure behind agents that actually know. Knowledge graphs, hybrid search, and a growing app ecosystem.",
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
