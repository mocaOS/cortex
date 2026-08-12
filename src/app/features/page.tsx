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
    question: "What is GraphRAG and how does Cortex implement it?",
    answer:
      "GraphRAG combines knowledge graph traversal with retrieval-augmented generation. Cortex automatically extracts entities and relationships from your documents, builds a traversable graph, and uses graph structure \u2014 communities, clusters, and multi-hop paths \u2014 alongside vector search to retrieve richer, more accurate context for LLM responses.",
  },
  {
    question: "How does hybrid search work in Cortex?",
    answer:
      "Cortex hybrid search combines three retrieval methods in a single API call: vector similarity search for semantic meaning, keyword search for exact matches, and graph traversal for relationship-based discovery. Results are merged and re-ranked using a cross-encoder model to maximize relevance.",
  },
  {
    question: "What file formats does Cortex support?",
    answer:
      "Cortex supports PDF, DOCX (Word), PPTX (PowerPoint), TXT, and Markdown files, plus images inside documents via built-in vision analysis. Web pages are ingested directly through built-in Web Import, and Git repositories sync code, docs, and wikis automatically. Documents are chunked, embedded, and processed for entity extraction.",
  },
  {
    question: "Can Cortex work with any LLM?",
    answer:
      "Yes. Cortex works with any OpenAI-compatible API \u2014 OpenAI, Anthropic Claude, Venice, or local models via vLLM/Ollama and LiteLLM. You can bring your own API key or use Cortex\u2019s hosted inference. The platform is model-agnostic by design, with independently configurable model slots for Q&A, extraction, relationships, vision, and embeddings.",
  },
  {
    question: "How does Cortex handle security?",
    answer:
      "Cortex is self-hosted, so your documents and knowledge graph stay on your own infrastructure. It ships with built-in prompt-injection protection, API keys that are hashed and can be scoped to specific collections with read or manage permissions, encrypted connector and skill secrets, key expiration and rotation, and per-key rate limiting and usage tracking. Because you bring your own LLM provider and keys, you decide exactly where inference runs. Enterprise plans add dedicated infrastructure and on-premise deployment options.",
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
              Knowledge graphs, hybrid search, and a growing app ecosystem
              &mdash; everything your agents need to reason over what your
              organization actually knows.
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
              Cortex provides eight core capabilities for AI agent memory: a
              knowledge graph with automated GraphRAG, conversation memory that
              persists across sessions, living sources that ingest the web and
              your Git repos, a Skills Hub built on the agentskills.io open
              standard, a growing app ecosystem, an API-first architecture with
              100+ REST endpoints, enterprise-grade security, and
              natural-language Ask AI with source citations.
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
            See Cortex in action: the Cortex Chat demo is connected to the
            Cortex GitHub repo and knows everything about it through the
            handbook and documentation &mdash; ask it anything about Cortex.
            Or register now for early access to the private beta.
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
