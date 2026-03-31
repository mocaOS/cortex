"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { PageTimestamp } from "@/components/ui/timestamp";

const changelogEntries = [
  {
    month: "March 2026",
    entries: [
      {
        title: "Skills Hub Launch",
        description:
          "Launched cortexskills.org as the central registry for agent skills. MCP server integration enables AI agents to discover and use organizational capabilities.",
      },
      {
        title: "Platform Engineering Support",
        description:
          "Added compliance skills propagation and multi-cluster deployment patterns for platform engineering teams.",
      },
    ],
  },
  {
    month: "February 2026",
    entries: [
      {
        title: "MCP Server",
        description:
          "Released the Cortex MCP (Model Context Protocol) server, enabling direct AI agent integration without web scraping. Available at github.com/mocaOS/cortex-mcp.",
      },
      {
        title: "Enhanced GraphRAG",
        description:
          "Improved community detection algorithms and cross-document entity resolution for more accurate knowledge graph construction.",
      },
    ],
  },
  {
    month: "January 2026",
    entries: [
      {
        title: "Hybrid Search v2",
        description:
          "Upgraded hybrid search with cross-encoder re-ranking, combining vector, keyword, and graph traversal results.",
      },
      {
        title: "Collections & Access Control",
        description:
          "Granular API key permissions and scoped collections for multi-tenant knowledge management.",
      },
    ],
  },
  {
    month: "December 2025",
    entries: [
      {
        title: "Private Beta Launch",
        description:
          "Cortex enters private beta with knowledge graph, 60+ API endpoints, RAG Q&A with citations, and the first app library.",
      },
    ],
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

export default function ChangelogPage() {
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
              <PageTimestamp date="March 2026" />
            </motion.div>
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className="w-8 h-px bg-accent" />
              Changelog
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              What&apos;s new
              <br />
              <span className="text-muted-foreground">in Cortex</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Latest updates, features, and improvements to the Cortex knowledge
              graph platform.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Changelog Timeline */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {changelogEntries.map((group, groupIndex) => (
              <motion.div
                key={group.month}
                className={groupIndex > 0 ? "mt-16" : ""}
                variants={itemVariants}
              >
                {/* Month Header */}
                <h2 className="text-sm font-mono uppercase tracking-wider text-accent mb-8">
                  {group.month}
                </h2>

                {/* Entries */}
                <div className="space-y-0">
                  {group.entries.map((entry, entryIndex) => (
                    <div
                      key={entry.title}
                      className="relative pl-8 pb-10 last:pb-0"
                    >
                      {/* Timeline line */}
                      {!(
                        groupIndex === changelogEntries.length - 1 &&
                        entryIndex === group.entries.length - 1
                      ) && (
                        <div className="absolute left-[3px] top-3 bottom-0 w-px bg-border" />
                      )}

                      {/* Timeline dot */}
                      <div className="absolute left-0 top-[6px] w-[7px] h-[7px] bg-accent" />

                      {/* Content */}
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {entry.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {entry.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
