"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { PageTimestamp } from "@/components/ui/timestamp";
import { PageFAQ } from "@/components/sections/page-faq";

const faqs = [
  {
    question:
      "How long does it take to get started with Cortex vs building in-house?",
    answer:
      "Two commands: npx @mocaos/cortex init and npx @mocaos/cortex serve. The instance is one process over one SQLite file, so there is no database to provision and no container stack to assemble. Building equivalent infrastructure in-house typically takes months for an initial version, plus ongoing maintenance.",
  },
  {
    question:
      "What if we already have some components built (e.g., a vector store)?",
    answer:
      "Cortex includes a vector index, FTS5 keyword search, a typed graph, and a provenance log in the same file, so you can replace the stack or complement it. Importers for COGX, Mem0, Letta, OpenClaw, and OKF bring existing memory across with authors and sources attached.",
  },
  {
    question:
      "Is Cortex cost-effective compared to hiring engineers to build this?",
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

const comparisonRows = [
  {
    label: "Time to First Query",
    diy: "Months for an initial version",
    cortex: "Two commands — init and serve",
  },
  {
    label: "Ongoing Maintenance",
    diy: "One to two full-time engineers",
    cortex: "One file and one process",
  },
  {
    label: "Entity Extraction",
    diy: "Build NER pipeline + LLM integration",
    cortex: "Auto-KG at Tier A; LLM graph at Tier D",
  },
  {
    label: "Graph Database",
    diy: "Deploy and manage a graph database",
    cortex: "Typed graph in the same SQLite file",
  },
  {
    label: "Vector Search",
    diy: "Deploy Pinecone, Weaviate, or pgvector",
    cortex: "Built into the same file",
  },
  {
    label: "Hybrid Search",
    diy: "Build custom merging and re-ranking logic",
    cortex: "FTS5 + vector + graph with a built-in reranker",
  },
  {
    label: "API Endpoints",
    diy: "Build and document from scratch",
    cortex: "REST /v1/*, a native MCP server, and two SDKs",
  },
  {
    label: "Access Control",
    diy: "Build auth, permissions, and API key management",
    cortex: "Scoped API keys",
  },
  {
    label: "Agent Integration",
    diy: "Build custom integration for every agent framework",
    cortex: "One-command harness wiring plus MCP",
  },
  {
    label: "Source Connectors",
    diy: "Build and maintain a sync service per provider",
    cortex: "Thirteen built-in connectors plus incremental Git sync",
  },
  {
    label: "Team Workspace",
    diy: "Build user management and a chat UI",
    cortex: "Companion Cortex Chat — shared projects and streaming answers",
  },
  {
    label: "Audit & Provenance",
    diy: "Design your own signatures and logs",
    cortex: "Ed25519-signed evidence out of the box",
  },
  {
    label: "Total Cost of Ownership",
    diy: "$500K-1M+/year (engineering + infrastructure)",
    cortex: "Apache-2.0 — no license fee; run on hardware you already have",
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

export default function CompareDiyPage() {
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
              <span className="text-muted-foreground">Building In-House</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Building agent memory in-house means assembling and maintaining a
              document pipeline, embedding system, vector store, graph database,
              entity extraction service, search API, and access control layer.
              Cortex provides the same pieces in one process over one SQLite
              file &mdash; FTS5, a vector index, a typed graph, an Ed25519
              provenance log, REST and MCP, plus two SDKs &mdash; so your team
              can focus on agents instead of infrastructure. It is Apache-2.0,
              self-hosted, and two commands to start.
            </motion.p>
          </div>
        </div>
      </section>

      {/* What You'd Need to Build */}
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
              What You&apos;d Need to Build
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              A production-grade AI agent memory system requires at least ten
              distinct infrastructure components, each with its own deployment,
              scaling, and maintenance requirements.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  title: "Document Processing",
                  desc: "PDF parsing, DOCX extraction, format detection, encoding handling. Each format has edge cases.",
                },
                {
                  title: "Chunking Pipeline",
                  desc: "Text splitting with overlap, section-aware chunking, metadata preservation. Strategy varies by document type.",
                },
                {
                  title: "Embedding Service",
                  desc: "Model selection, batch processing, rate limiting, model versioning. Re-embedding when models change.",
                },
                {
                  title: "Vector Database",
                  desc: "Deploy, configure, and maintain Pinecone, Weaviate, pgvector, or similar. Index management and scaling.",
                },
                {
                  title: "Graph Database",
                  desc: "Deploy and manage a graph database. Schema design, query optimization, backup and recovery.",
                },
                {
                  title: "Entity Extraction",
                  desc: "NER models, LLM-powered extraction, entity resolution, deduplication. Cross-document entity linking.",
                },
                {
                  title: "Relationship Mapping",
                  desc: "Relationship type classification, confidence scoring, graph construction. Community detection algorithms.",
                },
                {
                  title: "Search API",
                  desc: "Query parsing, multi-source retrieval, result merging, re-ranking. Rate limiting and caching.",
                },
                {
                  title: "Auth & Permissions",
                  desc: "API key management, scoped access, rate limits, audit logging. Multi-tenant isolation.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="bg-background p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">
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

      {/* The Hidden Costs */}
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
              The Hidden Costs
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              The initial build is only the beginning. Maintaining a custom
              knowledge infrastructure stack creates ongoing costs that compound
              over time.
            </motion.p>
            <motion.div
              className="grid md:grid-cols-2 gap-8"
              variants={containerVariants}
            >
              {[
                {
                  title: "Maintenance Burden",
                  desc: "Every dependency needs updating. Vector DB versions, graph DB patches, model updates, API changes. Each upgrade risks breaking downstream components. Budget 1-2 full-time engineers just for maintenance.",
                },
                {
                  title: "Integration Testing",
                  desc: "Ten components means dozens of integration points. Changes to the chunking strategy affect embeddings, which affect search quality, which affects Q&A accuracy. End-to-end testing is non-trivial.",
                },
                {
                  title: "Schema Evolution",
                  desc: "As your document types change, your entity extraction and graph schema need to evolve. Migrating a production knowledge graph without downtime requires careful planning and tooling.",
                },
                {
                  title: "Security & Compliance",
                  desc: "Each component needs its own security hardening, access controls, and audit logging. SOC 2 compliance across a custom stack means auditing every service independently.",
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

      {/* What Cortex Provides Out of the Box */}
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
              What Cortex Provides Out of the Box
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              Instead of building and maintaining ten components, run one
              process over one SQLite file. Cortex ships the full memory stack
              and leaves the deployment surface at a single directory.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  title: "One Process, One File",
                  desc: "Document handling, chunking, embedding, vector search, and the typed graph live in one SQLite file. Nothing else to deploy.",
                },
                {
                  title: "Automatic Entity Extraction",
                  desc: "Upload a document and Cortex extracts entities, maps relationships, and builds the knowledge graph automatically. No ML pipeline to maintain.",
                },
                {
                  title: "Hybrid Search",
                  desc: "FTS5 keyword, vector, and graph retrieval with a built-in CPU cross-encoder or an optional GPU reranker. One process, no retrieval pipeline to maintain.",
                },
                {
                  title: "Citations & Provenance",
                  desc: "Every search result and Q&A response includes source citations. Your agents can always show where their answers come from.",
                },
                {
                  title: "Drop-in Agent Skill",
                  desc: "A portable, plain-text skill file gives any agent direct access to your knowledge graph. No custom adapter code needed.",
                },
                {
                  title: "Scoped API Keys",
                  desc: "Issue keys scoped to exactly the knowledge an agent or application should reach, without a separate gateway.",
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
                      Build In-House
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
                        {row.diy}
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
        subtitle="Common questions about building vs buying AI agent memory."
      />

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Ship agents, not infrastructure
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Stop building plumbing and start building products. The Cortex Chat
            demo runs on our own instance, with the handbook and documentation
            ingested &mdash; ask it anything about Cortex, or read the source.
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
