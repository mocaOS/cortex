import type { Metadata } from "next";
import {
  BreadcrumbJsonLd,
  ProductJsonLd,
  FAQJsonLd,
  SoftwareApplicationJsonLd,
} from "@/components/seo/json-ld";
import { pricingTiers, pricingFaqs } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing - Cortex",
  description:
    "Simple, transparent pricing that scales with you. Start for free, then Individual at $19/month, Enthusiast at $79/month, and Business at $249/month — the memory layer for your AI agents, with GraphRAG, hybrid search, and cited Q&A.",
  path: "/pricing",
  image: "/Background_03.jpg",
  imageAlt:
    "Cortex pricing — free to start, then Individual, Enthusiast, and Business plans for AI agent memory",
  ogDescription:
    "Simple, transparent pricing that scales with you. Free to start — the memory layer for your AI agents.",
  keywords: [
    "Cortex pricing",
    "AI agent memory pricing",
    "knowledge graph pricing",
    "GraphRAG pricing",
    "free knowledge graph",
  ],
});

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const productOffers = pricingTiers
    .filter((tier) => tier.price !== "Custom")
    .map((tier) => ({
      name: `Cortex ${tier.name}`,
      price: tier.price.replace("$", ""),
      priceCurrency: "USD",
      description: tier.description,
    }));

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Pricing", url: "https://cortex.eco/pricing" },
        ]}
      />
      <ProductJsonLd
        name="Cortex"
        description="The memory layer for AI agents — a shared knowledge graph your agents read, write, and reason over. Plans from Free to Enterprise."
        offers={productOffers}
      />
      <SoftwareApplicationJsonLd offers={productOffers} />
      <FAQJsonLd faqs={pricingFaqs} />
      {children}
    </>
  );
}
