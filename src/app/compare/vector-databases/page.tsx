"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { PageTimestamp } from "@/components/ui/timestamp";
import { PageFAQ } from "@/components/sections/page-faq";

const faqs = [
  {
    question: "Can I use Cortex alongside my existing vector database?",
    answer:
      "You can, but you likely won't need to. Cortex includes built-in vector search as part of its hybrid retrieval system. If you already have data in Pinecone or Weaviate, Cortex can ingest your source documents and build a richer knowledge representation on top.",
  },
  {
    question:
      "How is Cortex different from adding a graph database to my vector DB?",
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

const comparisonRows = [
  {
    label: "Primary Model",
    vectorDb: "Embedding vectors",
    cortex: "Knowledge graph + embeddings",
  },
  {
    label: "Search Method",
    vectorDb: "Approximate nearest neighbor (ANN)",
    cortex: "Hybrid: vector + keyword + graph traversal",
  },
  {
    label: "Entity Extraction",
    vectorDb: "Not included — requires external pipeline",
    cortex: "Automatic, built into ingestion",
  },
  {
    label: "Relationship Mapping",
    vectorDb: "Not supported",
    cortex: "Automatic entity relationship discovery",
  },
  {
    label: "Cross-Document Reasoning",
    vectorDb: "Not possible — documents are isolated vectors",
    cortex: "Graph traversal connects entities across documents",
  },
  {
    label: "Citation Support",
    vectorDb: "Basic metadata return",
    cortex: "Full source citations with entity provenance",
  },
  {
    label: "Q&A Layer",
    vectorDb: "None — retrieval only, you build generation",
    cortex: "Cited answers grounded in signed evidence, with durable bi-temporal memory",
  },
  {
    label: "API Completeness",
    vectorDb: "CRUD for vectors, search queries",
    cortex: "REST /v1/*, a native MCP server with 8 tools, and TypeScript and Python SDKs",
  },
  {
    label: "Built For",
    vectorDb: "General-purpose similarity search",
    cortex: "Institutional memory and accountable agent knowledge",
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

export default function CompareVectorDatabasesPage() {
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
              <span className="text-muted-foreground">Vector Databases</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Vector databases like Pinecone, Weaviate, and Qdrant store
              embeddings and return results by similarity. Cortex keeps a vector
              index, FTS5 keyword search, a typed knowledge graph, and an Ed25519
              provenance log in one SQLite file &mdash; then combines lexical,
              semantic, and structural evidence. Vector databases find similar
              text; Cortex finds connected, citable knowledge.
            </motion.p>
          </div>
        </div>
      </section>

      {/* What Vector Databases Do Well */}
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
              What Vector Databases Do Well
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              Vector databases are purpose-built for one thing: storing and
              searching high-dimensional embeddings at scale. They excel at this.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-3 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  title: "Similarity Search",
                  desc: "Fast approximate nearest neighbor search across billions of vectors. Optimized for low-latency retrieval at massive scale.",
                },
                {
                  title: "Horizontal Scale",
                  desc: "Designed to distribute vector storage across clusters. Add nodes to handle more embeddings without architectural changes.",
                },
                {
                  title: "Speed",
                  desc: "Sub-millisecond query times for simple similarity lookups. Highly optimized indexing algorithms like HNSW and IVF.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="bg-background p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What Vector Databases Can't Do */}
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
              What Vector Databases Can&apos;t Do
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              Similarity search finds text that looks like your query. It does
              not understand what the text means, who it mentions, or how
              concepts relate to each other.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 gap-8"
              variants={containerVariants}
            >
              {[
                {
                  title: "No Relationship Discovery",
                  desc: "Vector databases store isolated points in embedding space. They cannot discover that Person A manages Project B, or that Concept X depends on Concept Y.",
                },
                {
                  title: "No Entity Extraction",
                  desc: "A vector DB stores the embedding of a text chunk. It does not know that the chunk mentions 'Sarah Chen' (a person) or 'Project Aurora' (a project).",
                },
                {
                  title: "No Cross-Document Reasoning",
                  desc: "Each document is a separate set of vectors. If two documents mention the same entity, the vector DB has no mechanism to connect them.",
                },
                {
                  title: "No Structural Understanding",
                  desc: "Vector similarity is purely geometric. It cannot distinguish between organizational hierarchy, temporal sequences, or causal relationships.",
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

      {/* What Cortex Adds */}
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
              What Cortex Adds
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              Cortex is not a vector database replacement &mdash; it is an
              accountable memory layer that includes a vector index as one
              component of a richer retrieval system.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  title: "Knowledge Graph",
                  desc: "Entities and relationships extracted automatically from every document, forming a traversable graph of organizational knowledge.",
                },
                {
                  title: "Graph Reasoning",
                  desc: "Typed relations and community summaries at Tier D surface context similarity search misses — multi-hop reasoning across entity boundaries, in the same file.",
                },
                {
                  title: "Hybrid Search",
                  desc: "Vector, keyword, and graph retrieval combined in one query with cross-encoder re-ranking. Three retrieval methods, one API call.",
                },
                {
                  title: "Entity-Aware Retrieval",
                  desc: "Search by entity type, relationship, or attribute — not just by text similarity. Find all projects managed by a specific person, for example.",
                },
                {
                  title: "Citations",
                  desc: "Every result includes full source attribution: document, chunk, and entity provenance. Built for AI agents that need to show their work.",
                },
                {
                  title: "API-First Platform",
                  desc: "REST under /v1/*, a native MCP server with eight composable tools, a zero-build /ui, and official TypeScript and Python SDKs. A drop-in skill file connects any harness.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="bg-background p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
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
              Comparison Table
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
                      Vector Databases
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
                        {row.vectorDb}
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

      {/* FAQ */}
      <PageFAQ
        faqs={faqs}
        sectionLabel="FAQ"
        title="Frequently Asked Questions"
        subtitle="Common questions about Cortex vs vector databases."
      />

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            More than similarity search
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Give your agents knowledge that understands relationships, not just
            resemblance. The Cortex Chat demo runs on our own instance with the
            handbook and documentation ingested &mdash; ask it anything, or read
            the source.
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
              href="https://github.com/mocaOS/cortex-app" target="_blank" rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Get Cortex on GitHub
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
