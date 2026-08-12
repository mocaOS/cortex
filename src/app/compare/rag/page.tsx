"use client";

import * as React from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { PageTimestamp } from "@/components/ui/timestamp";
import { PageFAQ } from "@/components/sections/page-faq";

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
    question:
      "Is Cortex slower than traditional RAG because of graph traversal?",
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

const comparisonRows = [
  {
    label: "Retrieval Method",
    traditional: "Vector similarity search",
    cortex: "Hybrid: vector + keyword + graph traversal",
  },
  {
    label: "Context Quality",
    traditional: "Semantically similar chunks",
    cortex: "Entity-aware, relationship-rich context",
  },
  {
    label: "Entity Awareness",
    traditional: "None — treats text as opaque chunks",
    cortex: "Automatic entity extraction and linking",
  },
  {
    label: "Cross-Document Reasoning",
    traditional: "Limited to chunk overlap",
    cortex: "Graph traversal across document boundaries",
  },
  {
    label: "Relationship Discovery",
    traditional: "Not supported",
    cortex: "Automatic relationship mapping and communities",
  },
  {
    label: "Hallucination Risk",
    traditional: "Higher — loose semantic matching",
    cortex: "Lower — grounded in entities and citations",
  },
  {
    label: "Conversation Memory",
    traditional: "Stateless — every query starts cold",
    cortex: "Persistent cross-session memory with a stable source ledger",
  },
  {
    label: "Setup Complexity",
    traditional: "Moderate — requires chunking, embedding, vector DB",
    cortex: "Low — single API handles full pipeline",
  },
  {
    label: "Maintenance",
    traditional: "Manual pipeline management",
    cortex: "Managed platform — or self-host the open-source (Apache-2.0) stack",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function CompareRagPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl">
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PageTimestamp date="July 2026" />
            </motion.div>
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className="w-8 h-px bg-accent" />
              Compare
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Cortex vs
              <br />
              <span className="text-muted-foreground">Traditional RAG</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Traditional RAG (Retrieval-Augmented Generation) retrieves text
              chunks via vector similarity search. Cortex goes further — it
              builds a knowledge graph from your documents, extracting entities
              and relationships, then combines graph traversal with vector and
              keyword search for retrieval. The result: AI agents get context
              that understands connections between concepts, not just
              semantically similar text fragments.
            </motion.p>
          </div>
        </div>
      </section>

      {/* How Traditional RAG Works */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-6"
              variants={itemVariants}
            >
              How Traditional RAG Works
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              A standard RAG pipeline follows four steps: chunk your documents
              into passages, generate vector embeddings for each chunk, store
              them in a vector database, then retrieve the most similar chunks at
              query time and pass them as context to an LLM.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  step: "01",
                  title: "Chunk",
                  desc: "Split documents into fixed-size text passages",
                },
                {
                  step: "02",
                  title: "Embed",
                  desc: "Generate vector embeddings for each chunk",
                },
                {
                  step: "03",
                  title: "Retrieve",
                  desc: "Find chunks with highest cosine similarity to the query",
                },
                {
                  step: "04",
                  title: "Generate",
                  desc: "Pass retrieved chunks as context to the LLM",
                },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  className="bg-background p-6 md:p-8"
                  variants={itemVariants}
                >
                  <span className="text-xs font-mono text-accent mb-3 block">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
            <motion.p
              className="text-muted-foreground mt-8 max-w-2xl"
              variants={itemVariants}
            >
              This works for simple question-answering, but it treats every
              document as isolated text. There is no understanding of entities,
              relationships, or how information connects across documents.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* How Cortex Enhances RAG */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-6"
              variants={itemVariants}
            >
              How Cortex Enhances RAG
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              Cortex adds a knowledge graph layer on top of vector search.
              Documents are not just chunked and embedded — they are analyzed for
              entities, relationships, and community structures that enable
              deeper reasoning.
            </motion.p>
            <motion.div className="grid md:grid-cols-2 gap-8" variants={containerVariants}>
              {[
                {
                  title: "Entity Extraction",
                  desc: "Cortex automatically identifies people, organizations, concepts, and other entities from your documents using NER and LLM-powered extraction.",
                },
                {
                  title: "Relationship Mapping",
                  desc: "Extracted entities are connected by typed relationships — who reports to whom, which projects relate to which teams, how concepts depend on each other.",
                },
                {
                  title: "GraphRAG & Community Detection",
                  desc: "The knowledge graph is analyzed for communities and clusters, enabling multi-hop reasoning and context that spans document boundaries.",
                },
                {
                  title: "Hybrid Search",
                  desc: "Every query combines vector similarity, BM25 keyword matching, and graph traversal. Results are merged and re-ranked with a cross-encoder for maximum relevance.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="border border-border p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Side-by-Side Comparison */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-12"
              variants={itemVariants}
            >
              Side-by-Side Comparison
            </motion.h2>
            <motion.div
              className="overflow-x-auto"
              variants={itemVariants}
            >
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 pr-4 text-sm font-semibold text-foreground w-1/4">
                      Capability
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-muted-foreground w-[37.5%]">
                      Traditional RAG
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-accent w-[37.5%]">
                      Cortex
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, index) => (
                    <tr key={index} className="border-b border-border">
                      <td className="py-4 pr-4 text-sm font-semibold text-foreground">
                        {row.label}
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {row.traditional}
                      </td>
                      <td className="py-4 px-4 text-sm text-foreground">
                        {row.cortex}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* When to Use What */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-12"
              variants={itemVariants}
            >
              When to Use What
            </motion.h2>
            <motion.div
              className="grid md:grid-cols-2 gap-px bg-border"
              variants={containerVariants}
            >
              <motion.div
                className="bg-background p-6 md:p-8"
                variants={itemVariants}
              >
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                  Traditional RAG is fine when
                </h3>
                <ul className="space-y-3">
                  {[
                    "You have a single document collection with simple Q&A needs",
                    "Documents are self-contained and don't reference each other",
                    "Speed matters more than context depth",
                    "You need a quick prototype or proof of concept",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                className="bg-background p-6 md:p-8"
                variants={itemVariants}
              >
                <h3 className="text-sm font-mono uppercase tracking-wider text-accent mb-4">
                  Cortex is better when
                </h3>
                <ul className="space-y-3">
                  {[
                    "Multiple documents relate to each other and share entities",
                    "You need entity-level precision, not just passage similarity",
                    "AI agents need organizational context — people, projects, processes",
                    "Accuracy and citation support matter more than raw speed",
                    "You want a managed platform instead of maintaining a pipeline",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <PageFAQ
        faqs={faqs}
        sectionLabel="FAQ"
        title="Frequently Asked Questions"
        subtitle="Common questions about Cortex vs traditional RAG."
      />

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Go beyond traditional RAG
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            See how Cortex&apos;s knowledge graph retrieval compares in
            practice: the Cortex Chat demo is connected to the Cortex GitHub
            repo and knows everything about it through the handbook and
            documentation &mdash; ask it anything about Cortex, or register
            now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://chat-support.cortex.eco"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Try Cortex Chat
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://app.cortex.eco/register" target="_blank" rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Register Now
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
