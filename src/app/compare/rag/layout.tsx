import type { Metadata } from "next";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "Can Cortex replace my existing RAG pipeline?",
    answer:
      "Yes. Cortex provides a complete retrieval pipeline out of the box — document ingestion, chunking, embedding, entity extraction, knowledge graph construction, and hybrid search. You can replace a traditional RAG stack with a single Cortex API integration.",
  },
  {
    question: "Does Cortex still use vector search?",
    answer:
      "Yes. Cortex combines vector similarity search with keyword search and knowledge graph traversal in a single hybrid query. You get the benefits of semantic search plus the structural understanding of a knowledge graph.",
  },
  {
    question: "How does Cortex handle hallucination compared to traditional RAG?",
    answer:
      "Cortex reduces hallucination risk by providing entity-aware context with citations. Instead of returning loosely similar text chunks, Cortex retrieves verified entities and their documented relationships, giving the LLM more precise and grounded context.",
  },
  {
    question: "Is Cortex slower than traditional RAG because of graph traversal?",
    answer:
      "Graph traversal adds minimal latency. Cortex's hybrid search is optimized to run vector, keyword, and graph queries in parallel, then merge and re-rank results. For most queries, the difference is negligible — and the improvement in context quality is significant.",
  },
  {
    question: "Can I use Cortex with my existing LLM provider?",
    answer:
      "Yes. Cortex is model-agnostic and works with any OpenAI-compatible API — OpenAI, Anthropic Claude, Venice, OpenRouter, or local models via vLLM, Ollama, and LiteLLM. Q&A, extraction, vision, and embeddings each get an independently configurable model slot, and embeddings can even come from a different provider than chat. Cortex handles retrieval; you choose the generation model.",
  },
  {
    question: "Does Cortex remember previous conversations, unlike stateless RAG?",
    answer:
      "Yes. Traditional RAG pipelines are stateless — every query starts cold. Cortex gives every conversation a durable memory: rolling summaries, durable facts, open questions, and a stable source ledger that carry across sessions, so agents compound what they learn instead of re-retrieving the same context.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Cortex vs RAG: Knowledge Graph vs Retrieval-Augmented Generation",
  description:
    "Compare Cortex's knowledge graph approach to traditional RAG pipelines. Learn why graph-based retrieval with entity relationships outperforms vector-only search for AI agent memory.",
  path: "/compare/rag",
  image: "/Background_07.jpeg",
  imageAlt:
    "Cortex vs RAG — knowledge graph retrieval with entity relationships compared to vector-only RAG pipelines",
  keywords: [
    "Cortex vs RAG",
    "knowledge graph vs RAG",
    "GraphRAG vs RAG",
    "retrieval augmented generation",
    "entity relationships",
    "hybrid search",
  ],
});

export default function CompareRagLayout({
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
          { name: "Cortex vs RAG", url: "https://cortex.eco/compare/rag" },
        ]}
      />
      <FAQJsonLd faqs={faqs} />
      {children}
    </>
  );
}
