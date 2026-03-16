"use client";

import * as React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Upload Documents",
    description:
      "Drag and drop PDFs, Word docs, markdown, or text files. Cortex extracts text, chunks content, and generates embeddings automatically.",
  },
  {
    number: "02",
    title: "Build Knowledge Graph",
    description:
      "GraphRAG extracts entities, relationships, and concepts. Your documents become a connected, traversable knowledge graph in Neo4j.",
  },
  {
    number: "03",
    title: "Query & Ask",
    description:
      "Search with hybrid retrieval or ask questions in natural language. Get accurate answers with source citations in milliseconds.",
  },
  {
    number: "04",
    title: "Launch Apps",
    description:
      "Browse the app library and launch integrations that extend your knowledge graph. Ingest from YouTube, Slack, Notion, and more — or request a custom app built for your team.",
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
            From documents to intelligence
            <br />
            <span className="text-muted-foreground">in four simple steps</span>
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
