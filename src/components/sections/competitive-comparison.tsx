"use client";

import * as React from "react";
import { motion } from "framer-motion";

const competitors = [
  {
    name: "Pinecone / Weaviate",
    differentiator:
      "Vector search finds similar text. Cortex finds connected knowledge.",
  },
  {
    name: "LangChain / LlamaIndex",
    differentiator:
      "Frameworks change every quarter. Your knowledge graph shouldn\u2019t have to.",
  },
  {
    name: "Glean / Guru",
    differentiator:
      "Search finds documents. Cortex finds meaning.",
  },
  {
    name: "DIY",
    differentiator:
      "You can build your own knowledge graph. You can also build your own database. Most people don\u2019t.",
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

export function CompetitiveComparison() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            How We Compare
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Not another tool
            <br />
            <span className="text-muted-foreground">in the stack</span>
          </h2>
        </div>

        {/* Comparison Grid */}
        <motion.div
          className="grid sm:grid-cols-2 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {competitors.map((comp) => (
            <motion.div
              key={comp.name}
              className="bg-background p-6 md:p-8"
              variants={itemVariants}
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3">
                vs {comp.name}
              </h3>
              <p className="text-lg font-semibold tracking-tight text-foreground leading-snug">
                {comp.differentiator}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
