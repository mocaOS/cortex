"use client";

import * as React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Initialize",
    description:
      "Run npx @mocaos/cortex init. Cortex creates one SQLite file containing FTS5 keyword search, the vector index, the typed graph, and the Ed25519 provenance log. No database server, no container stack, no keys.",
  },
  {
    number: "02",
    title: "Serve",
    description:
      "Run npx @mocaos/cortex serve. The REST API under /v1/*, the native MCP server, and the zero-build /ui Graph Explorer come up in the same process — under 60 MB, cold start under 300 ms.",
  },
  {
    number: "03",
    title: "Connect Sources",
    description:
      "Use the thirteen built-in connectors, incremental GitHub, GitLab, and Gitea sync, the file parsers, or the importers. Every record keeps its source and author as signed evidence.",
  },
  {
    number: "04",
    title: "Choose a Tier",
    description:
      "Start at Tier A with zero keys and zero network. Switch on a GPU reranker, 2048-d neural embeddings, or the parallel LLM graph through environment variables — same engine, same file, no re-indexing.",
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

export function HowItWorks() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            How It Works
          </span>
          <h2 className="text-display-sm md:text-display text-foreground">
            From an empty directory
            <br />
            <span className="text-muted-foreground">to institutional memory</span>
          </h2>
        </div>

        {/* Steps - Mobile: Stacked, Desktop: Grid */}
        <motion.div
          className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={itemVariants}
            >
              {/* Step Number */}
              <div className="mb-6 lg:mb-8">
                <span className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-border hover:text-accent transition-colors duration-150 cursor-default">
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector line (desktop only, between items) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-12 h-px bg-border -translate-x-6" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
