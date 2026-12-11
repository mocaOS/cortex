import type { Metadata } from "next";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "How long does it take to get started with Cortex vs building in-house?",
    answer:
      "Two commands: npx @mocaos/cortex init and npx @mocaos/cortex serve. The instance is one process over one SQLite file, so there is no database to provision and no container stack to assemble. Building equivalent infrastructure in-house typically takes months for an initial version, plus ongoing maintenance.",
  },
  {
    question: "What if we already have some components built (e.g., a vector store)?",
    answer:
      "Cortex includes a vector index, FTS5 keyword search, a typed graph, and a provenance log in the same file, so you can replace the stack or complement it. Importers for COGX, Mem0, Letta, OpenClaw, and OKF bring existing memory across with authors and sources attached.",
  },
  {
    question: "Is Cortex cost-effective compared to hiring engineers to build this?",
    answer:
      "A senior ML engineer costs $200-350K/year fully loaded, and maintaining a memory stack usually takes more than one. Cortex is Apache-2.0 with no license fee and no account: the cost is the hardware you already run, plus the models you choose to enable in higher tiers.",
  },
  {
    question: "Can we migrate away from Cortex if we need to?",
    answer:
      "Yes. Everything lives in one SQLite file you can copy, inspect, back up, and move. The software is Apache-2.0, so there is no lock-in on the content or the engine.",
  },
  {
    question: "Does Cortex support on-premise deployment?",
    answer:
      "It is the default. Cortex runs wherever Node runs — a laptop, a server, or a container. Docker and Coolify work if you want them, but no container stack is required. Tier A needs zero keys and zero network access.",
  },
  {
    question: "What does Cortex need to run?",
    answer:
      "A Node runtime and a writable directory. Tier A uses a deterministic multilingual embedder, a built-in CPU reranker, FTS5, and Auto-KG with zero keys and zero network. The installed footprint is under 60 MB and a cold start is under 300 ms. Higher tiers add a GPU reranker, neural embeddings, or a parallel LLM graph through environment variables, with no re-indexing.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Cortex vs Building In-House: Buy vs Build for AI Agent Memory",
  description:
    "Should you build your own agent memory infrastructure or run Cortex? Compare the cost, complexity, and timeline of assembling a stack of services against one process over one SQLite file.",
  path: "/compare/diy",
  image: "/Background_03.jpg",
  imageAlt:
    "Cortex vs building in-house — cost, complexity, and timeline of a DIY memory stack against one process and one SQLite file",
  keywords: [
    "buy vs build AI memory",
    "DIY knowledge graph",
    "build vs buy RAG",
    "AI infrastructure cost",
    "open source knowledge graph",
    "self-hosted memory layer",
    "single SQLite file",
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
