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

      {/* Short version */}
      <section className="border-b border-border">
        <div className="section-container py-12 md:py-16">
          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="text-xs font-mono uppercase tracking-widest text-accent mb-4 block">
              In short
            </span>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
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

      {/* Section index */}
      <section className="border-b border-border">
        <div className="section-container py-10 md:py-12">
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
            Explore the features
          </p>
          <nav
            aria-label="Feature sections"
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3"
          >
            {detailedFeatures.map((feature, index) => (
              <a
                key={feature.id}
                href={`#${feature.id}`}
                className="group flex items-baseline gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                <span className="text-[10px] font-mono text-accent shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{feature.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Feature Deep Dives */}
      {detailedFeatures.map((feature, index) => (
        <section
          key={feature.id}
          id={feature.id}
          className="border-b border-border scroll-mt-24"
        >
          <div className="section-container py-16 md:py-20">
            <motion.div
              className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] gap-10 lg:gap-16 items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              {/* Heading */}
              <motion.div
                variants={itemVariants}
                className="lg:sticky lg:top-28 self-start"
              >
                <div className="flex items-center gap-4 mb-6">
                  <feature.icon
                    className="h-8 w-8 md:h-10 md:w-10 text-accent"
                    strokeWidth={1.5}
                  />
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(detailedFeatures.length).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
                  {feature.title}
                </h2>
                <p className="text-base md:text-lg text-accent leading-snug">
                  {feature.subtitle}
                </p>
              </motion.div>

              {/* Details */}
              <motion.div variants={itemVariants}>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {feature.description}
                </p>
                <ul className="space-y-4">
                  {feature.capabilities.map((capability, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="w-3 h-px bg-accent mt-3 shrink-0" />
                      <span className="text-foreground/90 leading-relaxed">
                        {capability}
                      </span>
                    </li>
                  ))}
                </ul>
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
