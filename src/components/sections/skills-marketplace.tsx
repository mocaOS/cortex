"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Blocks, Layers, Store } from "lucide-react";

const agents = [
  "Claude Code",
  "Cursor",
  "VS Code Copilot",
  "Gemini CLI",
  "OpenHands",
  "GitHub Copilot",
  "Goose",
  "Roo Code",
];

const benefits = [
  {
    icon: Blocks,
    title: "Open standard, infinite reach",
    description:
      "Skills follow the agentskills.io format adopted by Claude Code, Cursor, VS Code Copilot, Gemini CLI, and 30+ agent products. Build once, deploy anywhere — including into Cortex.",
  },
  {
    icon: Layers,
    title: "Capabilities on demand",
    description:
      "Each skill teaches Cortex a new capability: legal review, data pipeline analysis, compliance checks, code review. Skills load on demand — no bloat, no wasted context.",
  },
  {
    icon: Store,
    title: "Browse or build your own",
    description:
      "Browse the skills marketplace for pre-built capabilities, or author your own in minutes. A SKILL.md file is all it takes — plain text, version-controlled, auditable.",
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
name: legal-review
description: >
  Review documents for compliance risks,
  flag regulatory concerns, and suggest
  remediation steps.
---

# Legal Review Skill

## When to use this skill
- Contract review and risk assessment
- Regulatory compliance checks
- Policy document auditing

## Capabilities
- Flag non-standard clauses
- Check against regulatory frameworks
- Generate compliance summaries`;

export function SkillsMarketplace() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Skills Marketplace
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Any skill extends
            <br />
            <span className="text-muted-foreground">
              your retrieval pipeline
            </span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Cortex implements the agentskills.io open standard. Skills are
            plain-text instruction files that teach the retrieval engine new
            capabilities — domain expertise, workflow automation, custom data
            analysis. Install a skill, and every agent querying your Cortex
            gains that capability instantly.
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

            {/* Compatible agents strip */}
            <motion.div variants={itemVariants} className="mt-2">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                Compatible agents
              </p>
              <div className="flex flex-wrap gap-2">
                {agents.map((name) => (
                  <span
                    key={name}
                    className="text-sm font-mono px-3 py-1 border border-accent/40 text-accent bg-accent/5"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Part of the{" "}
                <a
                  href="https://agentskills.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  agentskills.io
                </a>{" "}
                ecosystem — supported by 30+ agent products
              </p>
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
                  skills/legal-review/SKILL.md
                </span>
              </div>

              {/* Code content */}
              <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
                {skillSnippet.split("\n").map((line, i) => {
                  const isHeading = line.startsWith("#");
                  return (
                    <span key={i}>
                      {isHeading ? (
                        <span className="text-foreground font-semibold">
                          {line}
                        </span>
                      ) : line.startsWith("---") ? (
                        <span className="text-accent/60">{line}</span>
                      ) : line.match(/^(name|description):/) ? (
                        <span>
                          <span className="text-accent">
                            {line.split(":")[0]}
                          </span>
                          <span>:{line.split(":").slice(1).join(":")}</span>
                        </span>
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
              Skills are the new apps.
            </span>{" "}
            The agentskills.io standard is adopted by the leading AI development
            tools. Every skill you install in Cortex is also portable to any
            compatible harness. One format, one ecosystem, zero lock-in.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
