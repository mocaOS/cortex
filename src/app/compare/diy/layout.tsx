import type { Metadata } from "next";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "How long does it take to get started with Cortex vs building in-house?",
    answer:
      "Most teams have Cortex ingesting documents and returning search results within a day. Building equivalent infrastructure in-house typically takes 3-6 months for an initial version, plus ongoing maintenance.",
  },
  {
    question: "What if we already have some components built (e.g., a vector store)?",
    answer:
      "Cortex can replace your entire retrieval stack or complement existing components. If you have documents already processed, you can re-ingest them into Cortex to gain knowledge graph, entity extraction, and hybrid search capabilities without rebuilding everything.",
  },
  {
    question: "Is Cortex cost-effective compared to hiring engineers to build this?",
    answer:
      "A single senior ML engineer costs $200-350K/year fully loaded. Building and maintaining a knowledge graph pipeline requires at least 2-3 engineers. Cortex plans start at $19/month, and even enterprise plans cost a fraction of the engineering team required for DIY.",
  },
  {
    question: "Can we migrate away from Cortex if we need to?",
    answer:
      "Yes. Your documents remain yours. Cortex provides API endpoints to export your data, entities, and relationships. There is no vendor lock-in on your source content.",
  },
  {
    question: "Does Cortex support on-premise deployment?",
    answer:
      "Enterprise plans include the option for dedicated infrastructure and on-premise deployment. Contact our team to discuss your specific requirements.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Cortex vs Building In-House: Buy vs Build for AI Agent Memory",
  description:
    "Should you build your own AI agent memory infrastructure or use Cortex? Compare the cost, complexity, and timeline of DIY knowledge graph systems vs a managed platform.",
  path: "/compare/diy",
  image: "/Background_03.jpg",
  imageAlt:
    "Cortex vs building in-house — cost, complexity, and timeline of DIY knowledge graph systems vs a managed platform",
  keywords: [
    "buy vs build AI memory",
    "DIY knowledge graph",
    "build vs buy RAG",
    "AI infrastructure cost",
    "managed knowledge graph",
  ],
});

export default function CompareDiyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Compare", url: "https://cortex.eco/compare/rag" },
          {
            name: "Cortex vs Building In-House",
            url: "https://cortex.eco/compare/diy",
          },
        ]}
      />
      <FAQJsonLd faqs={faqs} />
      {children}
    </>
  );
}
