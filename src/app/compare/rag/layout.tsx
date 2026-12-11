import type { Metadata } from "next";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "Can Cortex replace my existing RAG pipeline?",
    answer:
      "Yes. Cortex covers ingestion, FTS5 keyword search, a binary/int8/float32 vector index, a typed knowledge graph, and cited retrieval in one process over one SQLite file. There is no vector database or graph database to run alongside it, and agents reach it through MCP, REST under /v1/*, or the TypeScript and Python SDKs.",
  },
  {
    question: "Does Cortex still use vector search?",
    answer:
      "Yes. The vector index lives in the same SQLite file as the FTS5 index and the typed graph, and retrieval combines lexical, semantic, and structural evidence. Node and relation lookups do not require a separate database hop.",
  },
  {
    question: "How does Cortex handle hallucination compared to traditional RAG?",
    answer:
      "Cortex grounds answers in signed evidence rather than loosely similar chunks. Every claim carries an author and a source, conflicting claims remain visible as contested, untrusted content stays quarantined as untrusted_external, and the graph abstains with nothing_known when it has no grounded answer.",
  },
  {
    question: "Is Cortex slower than traditional RAG because of graph traversal?",
    answer:
      "Retrieval modes share one process and one file, so there is no network hop between vector, keyword, and graph lookups. Tier A runs entirely on CPU with a deterministic embedder and a built-in reranker, and a cold start is under 300 ms.",
  },
  {
    question: "Can I use Cortex with my existing LLM provider?",
    answer:
      "Yes. Tier A needs no model provider at all. Higher tiers work with any OpenAI-compatible API — local models on vLLM, SGLang, llama.cpp, or LiteLLM, DGX Spark and local GPUs, private zero-data-retention Venice.ai, or a hosted provider. Rerank, embed, and extraction each have their own model slot.",
  },
  {
    question: "Does Cortex remember previous conversations, unlike stateless RAG?",
    answer:
      "Yes. Traditional RAG is stateless: every query starts cold. Cortex stores beliefs, relations, and their provenance as durable, bi-temporal records, so an agent compounds what it learns across sessions and can show which source a claim came from.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Cortex vs RAG: Accountable Knowledge Graph vs Retrieval-Augmented Generation",
  description:
    "Compare Cortex to traditional RAG pipelines. Cortex combines FTS5 keyword search, a vector index, a typed knowledge graph, and Ed25519-signed provenance in one SQLite file, so retrieval is grounded and auditable.",
  path: "/compare/rag",
  image: "/Background_07.jpeg",
  imageAlt:
    "Cortex vs RAG — accountable knowledge graph retrieval compared to vector-only RAG pipelines",
  keywords: [
    "Cortex vs RAG",
    "knowledge graph vs RAG",
    "accountable retrieval",
    "retrieval augmented generation",
    "signed provenance",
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
