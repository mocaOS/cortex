import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Features - Cortex",
  description:
    "The memory layer for AI agents: a shared knowledge graph, hybrid search, natural-language Q&A with citations, a bi-directional skill system, an app ecosystem, and 60+ API endpoints.",
  openGraph: {
    images: ["/social-prev.jpg"],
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
