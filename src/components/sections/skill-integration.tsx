"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { FileText, Upload } from "lucide-react";

const harnesses = [
  { name: "Hermes", status: "supported" },
  { name: "OpenClaw", status: "supported" },
  { name: "Claude Code", status: "supported" },
  { name: "OpenCode", status: "supported" },
  { name: "Pi", status: "supported" },
  { name: "Any MCP client", status: "supported" },
];

const cortexSkillSnippet = `---
name: cortex
description: >
  Read, write, and reason over the institution's
  accountable knowledge graph. Use for questions
  about internal decisions, sources, or context.
---

# Cortex Skill

Cortex is a single-process memory layer over one
SQLite file: full-text and vector search, a typed
graph, and Ed25519-signed provenance.

## When to use this skill

- Any question about internal policy or process
- Context about past decisions or projects
- Entity and relation lookups
- Claims that need a citable source

## How to use it

- Discover capabilities at GET /health
- Query through MCP or the REST API under /v1/*
- Keep recorded_by and asserted_by distinct
- Surface contested beliefs instead of picking one`;

// Every harness can wire itself in one command.
const installSnippet = `$ npx @mocaos/cortex install all

  hermes        wired
  openclaw      wired
  claude-code   wired
  opencode      wired
  pi            wired

  skills        cortexskills.org
  check         GET /health
  tier          A (zero keys, zero network)`;

function SkillFile({ path, snippet }: { path: string; snippet: string }) {
  return (
    <div className="border border-border bg-muted h-full">
      {/* File header bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-background">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
        </div>
        <span className="text-xs font-mono text-muted-foreground">{path}</span>
      </div>

      {/* Code content */}
      <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
        {snippet.split("\n").map((line, i) => {
          const isHeading = line.startsWith("#");
          return (
            <span key={i}>
              {isHeading ? (
                <span className="text-foreground font-semibold">{line}</span>
              ) : line.startsWith("---") ? (
                <span className="text-accent/60">{line}</span>
              ) : line.match(/^(name|description):/) ? (
                <span>
                  <span className="text-accent">{line.split(":")[0]}</span>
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
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function SkillIntegration() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Skill System
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Teach your agent
            <br />
            <span className="text-accent">how to use Cortex.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Cortex skills are plain-text instruction files published at{" "}
            <a
              href="https://cortexskills.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-semibold"
            >
              cortexskills.org
            </a>
            . An agent fetches the skill it needs and follows the recipe &mdash;
            installing Cortex, wiring its harness, recalling with citations,
            recording evidence, or building an app on the API. Skills are
            fetched when needed, with no extra runtime inside the engine.
          </p>
        </div>

        {/* Skills and installation */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          <motion.div
            className="flex flex-col gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={itemVariants}
          >
            <div className="flex items-center gap-3">
              <Upload className="h-5 w-5 text-accent" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Start with the Cortex skill
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Give any compatible agent the root skill. It knows how to read,
              write, and reason over your graph through the native MCP server
              with eight composable tools, or the REST API under /v1/*. Focused
              skills cover setup, search, the graph, collections, auth, memory
              hygiene, harness wiring, and building around Cortex.
            </p>
            <SkillFile path="cortex/SKILL.md" snippet={cortexSkillSnippet} />
          </motion.div>

          <motion.div
            className="flex flex-col gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={itemVariants}
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-accent" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Wire a harness in one command
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Prefer a direct setup?{" "}
              <code className="text-accent">npx @mocaos/cortex install all</code>{" "}
              wires Hermes, OpenClaw, Claude Code, OpenCode, and Pi in one
              command. Building your own product? The TypeScript SDK
              (@mocaos/cortex-client) and the zero-dependency Python SDK (pip
              install mocaos-cortex) wrap the API.
            </p>
            <div className="mt-2">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                Works with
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
            </div>
            <SkillFile path="npx @mocaos/cortex install all" snippet={installSnippet} />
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
          <p className="text-foreground text-sm leading-relaxed flex items-start gap-3">
            <FileText
              className="h-5 w-5 text-accent shrink-0 mt-0.5"
              strokeWidth={1.5}
            />
            <span>
              <span className="text-accent font-semibold">
                One open format, fetched when needed.
              </span>{" "}
              Skills are portable Markdown, version-controlled and auditable,
              with no runtime dependency. Browse the catalogue at{" "}
              <a
                href="https://cortexskills.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-semibold"
              >
                cortexskills.org
              </a>{" "}
              or follow a focused skill straight from its URL.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
