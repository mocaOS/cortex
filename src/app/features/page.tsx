"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { detailedFeatures } from "@/data/features";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const featuresFaqs = [
  {
    question: "What makes Cortex memory accountable?",
    answer:
      "Every claim is Ed25519-signed immutable evidence with recorded_by kept distinct from asserted_by. Beliefs are bi-temporal with six standings, and conflicting claims remain visible as contested with both authors and verbatim quotes. Forgetting is barrier-first and crypto-shredded, with durable value-keyed tombstones across every derived belief, relation, summary, vector, export, and synced replica. Re-feeding a forgotten source is blocked.",
  },
  {
    question: "How do the modular Tiers A to D differ?",
    answer:
      "Tier A runs with zero keys and zero network: a deterministic multilingual embedder, a built-in CPU reranker, FTS5, and Auto-KG. Tier B adds a dedicated GPU cross-encoder reranker. Tier C adds 2048-d neural embeddings for dense semantic and cross-lingual recall, backfilling through /v1/reembed. Tier D adds a parallel LLM graph with typed entities and relations, verbatim-quoted beliefs, community summaries, multi-hop traversal, and adaptive confidence routing. All four use the same SQLite file, and upgrading is an environment change with no re-indexing.",
  },
  {
    question: "What sources can Cortex ingest?",
    answer:
      "Thirteen built-in zero-dependency connectors — Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl — plus incremental GitHub, GitLab, and Gitea sync. Zero-dependency parsers handle PDF, DOCX/PPTX/EPUB, HTML, CSV, and JSON/YAML, and importers bring in COGX, Mem0, Letta, OpenClaw, and OKF data.",
  },
  {
    question: "How do agents connect?",
    answer:
      "The native MCP server exposes eight composable tools over Streamable HTTP and stdio. The REST API under /v1/* covers ingestion, search, beliefs, graph traversal, forgetting, and re-embedding. The official TypeScript SDK (@mocaos/cortex-client) and the zero-dependency Python SDK (mocaos-cortex) wrap both. Framework bridges for LangGraph, CrewAI, Pydantic AI, Vercel AI SDK, OpenAI Agents, and LiteLLM require no framework imports, and npx @mocaos/cortex install all wires Hermes, OpenClaw, Claude Code, OpenCode, and Pi.",
  },
  {
    question: "Does Cortex work with local models and private inference?",
    answer:
      "Yes. Tier A needs no model provider at all. Higher tiers work with local open models on vLLM, SGLang, llama.cpp, or LiteLLM, including DGX Spark and local GPUs. Private zero-data-retention Venice.ai is first-class with a built-in CPU rerank mode, and any OpenAI-compatible API works. Rerank, embed, and extraction each have their own model slot.",
  },
  {
    question: "How does Cortex handle untrusted content?",
    answer:
      "Untrusted web, connector, and third-party content enters quarantine as untrusted_external, and summarization can never upgrade its trust level. Planted instructions therefore cannot quietly become trusted beliefs. When the graph has no grounded answer, Cortex abstains with nothing_known instead of guessing. Telemetry is zero and, at Tier A, no network access is required.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function FeaturesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <Image
          src="/Background_07.jpeg"
          alt="Abstract Cortex visual representing the knowledge graph and hybrid search features"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-10 select-none pointer-events-none"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="section-container py-20 md:py-28">
          <div className="max-w-[80%]">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              Features
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              The infrastructure behind
              <br />
              <span className="text-accent">agents that actually know</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Accountable memory, modular tiers, connectors, MCP, and SDKs
              &mdash; the whole memory layer in one process over a single SQLite
              file, so your agents can reason over what your institution
              actually knows.
            </motion.p>
          </div>
        </div>
      </section>

      {/* TL;DR Summary */}
      <section className="border-b border-border">
        <div className="section-container py-10 md:py-14">
          <motion.div
            className="border-l-2 border-accent pl-6 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="italic text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground not-italic">TL;DR:</span>{" "}
              Cortex is the open-source institutional memory layer for AI agents.
              It combines Ed25519-signed evidence, bi-temporal beliefs with
              visible contested claims, barrier-first crypto-shred forgetting,
              and poisoning defense with FTS5 BM25, a vector index, and a typed
              knowledge graph in one SQLite file. Four modular tiers add a GPU
              reranker, neural embeddings, and a parallel LLM graph without
              re-indexing. Agents reach it through a native MCP server, REST
              under /v1/*, TypeScript and Python SDKs, thirteen built-in
              connectors, and one-command harness wiring.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Deep Dives */}
      {detailedFeatures.map((feature, index) => (
        <section
          key={feature.id}
          id={feature.id}
          className={`border-b border-border ${
            index % 2 === 1 ? "bg-muted" : ""
          }`}
        >
          <div className="section-container py-20 md:py-28">
            <motion.div
              className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              {/* Content */}
              <motion.div variants={itemVariants}>
                {/* Icon */}
                <div className="mb-6">
                  <feature.icon
                    className="h-8 w-8 md:h-10 md:w-10 text-accent"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h2 className="text-display-sm text-foreground mb-2">
                  {feature.title}
                </h2>
                <p className="text-lg text-accent mb-6">{feature.subtitle}</p>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {feature.description}
                </p>

                {/* Capabilities */}
                <ul className="space-y-3">
                  {feature.capabilities.map((capability, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Metrics */}
              <motion.div variants={itemVariants}>
                <div className="border border-border p-8 bg-background">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-8">
                    Key Metrics
                  </h3>
                  <div className="space-y-8">
                    {feature.metrics.map((metric, i) => (
                      <div key={i}>
                        <div className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-2">
                          {metric.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <PageFAQ
        faqs={featuresFaqs}
        sectionLabel="Features FAQ"
        title="Frequently asked questions"
        subtitle="Technical details about Cortex capabilities."
      />

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Give your agents real memory
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            See Cortex in action: the Cortex Chat demo runs on our own instance,
            with the handbook and documentation ingested &mdash; ask it anything
            about Cortex. Or read the source and start your own file.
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
