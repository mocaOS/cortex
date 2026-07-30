import type { Metadata } from "next";
import {
  BreadcrumbJsonLd,
  ProductJsonLd,
  FAQJsonLd,
} from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { pricingTiers, pricingFaqs } from "@/data/pricing";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — Free Trial, Plans from $29/month - Cortex",
  description:
    "Simple, transparent pricing that scales with you. Start with a 7-day free trial, then Individual at $29/month, Enthusiast at $99/month, and Business at $349/month — save 10% when you pay annually. The memory layer for your AI agents, with GraphRAG, hybrid search, and cited Q&A.",
  path: "/pricing",
  image: "/Background_03.jpg",
  imageAlt:
    "Cortex pricing — 7-day free trial, then plans from $29/month for the agent memory layer",
  ogTitle: "Pricing - Cortex",
  ogDescription:
    "Simple, transparent pricing that scales with you. 7-day free trial — the memory layer for your AI agents.",
  keywords: [
    "Cortex pricing",
    "knowledge graph pricing",
    "agent memory pricing",
    "GraphRAG pricing",
    "RAG as a service pricing",
    "free trial",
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
      <FAQJsonLd faqs={pricingFaqs} />
      {children}
    </>
  );
}
