import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "About - Cortex",
  description:
    "Cortex is the memory layer for AI agents, built by the Museum of Crypto Art. Learn the mission behind giving every agent a shared knowledge graph of what your organization knows.",
  openGraph: {
    images: ["/social-prev.jpg"],
    title: "About - Cortex",
    description:
      "Built by the Museum of Crypto Art. Cortex is the memory layer for AI agents — a shared knowledge graph of what your organization knows.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "About", url: "https://cortex.eco/about" },
        ]}
      />
      {children}
    </>
  );
}
