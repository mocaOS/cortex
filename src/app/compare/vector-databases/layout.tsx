import type { Metadata } from "next";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "Can I use Cortex alongside my existing vector database?",
    answer:
      "You can, but you likely won't need to. Cortex includes built-in vector search as part of its hybrid retrieval system. If you already have data in Pinecone or Weaviate, Cortex can ingest your source documents and build a richer knowledge representation on top.",
  },
  {
    question: "How is Cortex different from adding a graph database to my vector DB?",
    answer:
      "Bolting a graph database onto a vector store still requires you to build and maintain the entity extraction pipeline, relationship mapping, and search merging logic. Cortex handles all of this automatically — from document ingestion through hybrid retrieval.",
  },
  {
    question: "Does Cortex scale like Pinecone or Weaviate?",
    answer:
      "Cortex is designed for organizational knowledge — thousands to millions of documents. For pure embedding storage at billion-scale, dedicated vector databases are optimized for that workload. Cortex is optimized for knowledge quality over raw vector throughput.",
  },
  {
    question: "What search methods does Cortex support?",
    answer:
      "Cortex supports vector similarity search, BM25 keyword search, and knowledge graph traversal — all in a single API call. Results are merged and re-ranked using a cross-encoder model for maximum relevance.",
  },
  {
    question: "Does Cortex provide citations for retrieved content?",
    answer:
      "Yes. Every Cortex retrieval result includes source citations with document references, chunk locations, and entity provenance. This is critical for AI agents that need to verify and attribute their responses.",
  },
  {
    question: "Is Cortex open source like Weaviate or Qdrant?",
    answer:
      "Yes. Cortex is open source under the Apache-2.0 license (github.com/mocaOS/cortex-app), and unlike a bare vector database, what you self-host is the complete memory layer — FTS5 keyword search, a vector index, a typed knowledge graph, and an Ed25519 provenance log in one SQLite file. Two commands start it — npx @mocaos/cortex init and npx @mocaos/cortex serve — and the file moves with you.",
  },
];

export const metadata: Metadata = pageMetadata({
  title:
    "Cortex vs Vector Databases: Accountable Memory vs Pinecone, Weaviate, Qdrant",
  description:
    "Compare Cortex to vector databases like Pinecone and Weaviate. Cortex keeps FTS5 keyword search, a vector index, a typed knowledge graph, and signed provenance in one SQLite file, so agents get connected, citable knowledge rather than nearest neighbours alone.",
  path: "/compare/vector-databases",
  image: "/Background_06.jpg",
  imageAlt:
    "Cortex vs vector databases — accountable memory layer compared to Pinecone, Weaviate, and Qdrant",
  keywords: [
    "Cortex vs Pinecone",
    "Cortex vs Weaviate",
    "knowledge graph vs vector database",
    "Qdrant alternative",
    "vector search vs hybrid search",
    "accountable memory",
  ],
});

export default function CompareVectorLayout({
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
            name: "Cortex vs Vector Databases",
            url: "https://cortex.eco/compare/vector-databases",
          },
        ]}
      />
      <FAQJsonLd faqs={faqs} />
      {children}
    </>
  );
}
