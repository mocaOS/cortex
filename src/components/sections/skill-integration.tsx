"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { BookOpen, Puzzle, Zap } from "lucide-react";

const harnesses = [
  { name: "OpenClaw", status: "supported" },
  { name: "Hermes Agent", status: "supported" },
  { name: "Claude Code", status: "supported" },
  { name: "Your harness", status: "open" },
];

const benefits = [
  {
    icon: Puzzle,
    title: "One file, any harness",
    description:
      "Drop the Cortex skill into any compatible AI harness. Your agent instantly understands how to query your knowledge graph — no bespoke integration required.",
  },
  {
    icon: BookOpen,
    title: "Teach, don't rebuild",
    description:
      "Skills are living instructions. As Cortex evolves, the skill evolves. Your agents always know the latest API surface, retrieval patterns, and query capabilities.",
  },
  {
    icon: Zap,
    title: "Zero-config activation",
    description:
      "No SDKs to install. No adapters to wire up. A skill file is plain text — readable, auditable, and forkable. Copy it in, and your agent gains organizational memory.",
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

const skillSnippet = `---
name: cortex
description: >
  Query your organization's knowledge graph.
  Use when answering questions about internal
  processes, decisions, or institutional context.
---

# Cortex Skill

Your organization's knowledge lives in Cortex —
a living knowledge graph built from your documents,
channels, and team activity.

## When to use this skill

- Any question about internal policy or process
- Context about past decisions or projects
- Entity lookups: people, teams, products, clients
- Cross-document synthesis and relationship queries

## Query

POST /api/v1/query
{ "q": "your natural-language question" }`;

export function SkillIntegration() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Skill Integration
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Teach your harness
            <br />
            <span className="text-muted-foreground">about your organization</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Cortex ships as a skill — a plain-text instruction file your AI
            harness can load. Drop it into OpenClaw, Hermes Agent, Claude Code,
            or any harness that speaks the skill protocol, and your agent gains
            immediate access to your organization&apos;s knowledge graph.
          </p>
        </div>

        {/* Two-column: benefits + code preview */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          {/* Left: Benefits */}
          <motion.div
            className="flex flex-col gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                className="flex gap-6"
                variants={itemVariants}
              >
                <div className="shrink-0 mt-1">
                  <benefit.icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Supported harnesses */}
            <motion.div variants={itemVariants} className="mt-2">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                Compatible harnesses
              </p>
              <div className="flex flex-wrap gap-2">
                {harnesses.map((h) => (
                  <span
                    key={h.name}
                    className={`text-sm font-mono px-3 py-1 border ${
                      h.status === "supported"
                        ? "border-accent/40 text-accent bg-accent/5"
                        : "border-border text-muted-foreground border-dashed"
                    }`}
                  >
                    {h.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Skill file preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="border border-border bg-muted h-full">
              {/* File header bar */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-background">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  cortex/SKILL.md
                </span>
              </div>

              {/* Code content */}
              <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
                {skillSnippet.split("\n").map((line, i) => {
                  const isFrontmatter = i >= 0 && i <= 7;
                  const isHeading = line.startsWith("#");
                  const isKey =
                    !isFrontmatter && line.match(/^[A-Z][a-z].*:$/);
                  return (
                    <span key={i}>
                      {isHeading ? (
                        <span className="text-foreground font-semibold">
                          {line}
                        </span>
                      ) : line.startsWith("---") ? (
                        <span className="text-accent/60">{line}</span>
                      ) : line.match(/^(name|description|>):?/) ||
                        line.match(/^(name|description):/) ? (
                        <span>
                          <span className="text-accent">{line.split(":")[0]}</span>
                          <span>:{line.split(":").slice(1).join(":")}</span>
                        </span>
                      ) : line.startsWith("POST") ? (
                        <span className="text-accent">{line}</span>
                      ) : line.startsWith("-") ? (
                        <span>
                          <span className="text-accent/70">-</span>
                          {line.slice(1)}
                        </span>
                      ) : (
                        <span>{line}</span>
                      )}
                      {"\n"}
                    </span>
                  );
                })}
              </pre>
            </div>
          </motion.div>
        </div>

        {/* Bottom callout */}
        <motion.div
          className="p-6 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-foreground text-sm leading-relaxed">
            <span className="text-accent font-semibold">
              The skill protocol is open.
            </span>{" "}
            Any harness that can load a markdown skill file gains access to
            Cortex. If your preferred harness isn&apos;t listed, copy the skill
            file in — it&apos;ll work. The format is intentionally portable:
            plain text, no runtime dependency, no SDK.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
