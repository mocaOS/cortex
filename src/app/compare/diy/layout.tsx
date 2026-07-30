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
      "A single senior ML engineer costs $200-350K/year fully loaded. Building and maintaining a knowledge graph pipeline requires at least 2-3 engineers. Cortex plans start at $29/month, and even enterprise plans cost a fraction of the engineering team required for DIY.",
  },
  {
    question: "Can we migrate away from Cortex if we need to?",
    answer:
      "Yes. Your documents remain yours, and the platform itself is open source (Apache-2.0). Full instance export/import moves your entire knowledge graph — documents, entities, relationships — between deployments, and because the same software runs in our cloud and on your own servers, leaving the managed cloud doesn't mean leaving Cortex. There is no lock-in on your content or on the software.",
  },
  {
    question: "Does Cortex support on-premise deployment?",
    answer:
      "Yes — and not just for Enterprise. Cortex is open source under Apache-2.0, and a single command (npx @mocaos/cortex) installs the full stack on your own infrastructure, with preflight checks, nightly verified backups, and automatic HTTPS; Coolify and Dokploy are supported out of the box. Enterprise plans add a managed option where our team sets Cortex up on your infrastructure and maintains it for you.",
  },
  {
    question: "If Cortex is open source, why not just self-host it for free?",
    answer:
      "You can — that's the point of the Apache-2.0 license, and the one-command installer makes it genuinely easy. What the managed cloud adds is everything around the software: provisioning, updates, monitoring, backups verified on our side, and support. Many teams start in the cloud to validate the use case in a day, then move on-premises with full export/import once it matters. Both paths run the identical stack.",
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
    "open source knowledge graph",
    "self-hosted RAG",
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
