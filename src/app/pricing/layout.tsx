import type { Metadata } from "next";
import {
  BreadcrumbJsonLd,
  ProductJsonLd,
  FAQJsonLd,
} from "@/components/seo/json-ld";
import { pricingTiers, pricingFaqs } from "@/data/pricing";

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
          { name: "Home", url: "https://cortex.so" },
          { name: "Pricing", url: "https://cortex.so/pricing" },
        ]}
      />
      <ProductJsonLd
        name="Cortex"
        description="Knowledge graph platform that gives AI agents queryable access to your organization's institutional knowledge. Plans from Free to Enterprise."
        offers={productOffers}
      />
      <FAQJsonLd faqs={pricingFaqs} />
      {children}
    </>
  );
}
