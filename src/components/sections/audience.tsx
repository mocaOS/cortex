"use client";

import * as React from "react";
import { Code, Building2, Users } from "lucide-react";
import { motion } from "framer-motion";

const audiences = [
  {
    icon: Building2,
    label: "For Enterprise Teams",
    title: "Make institutional memory survive beyond tenure",
    description:
      "You want your teams faster, your customers better served, and your institutional knowledge to outlive the people who carry it — and to stay defensible when someone asks where a claim came from.",
    points: [
      "Self-hosted on your own infrastructure, in one SQLite file",
      "Signed evidence with recorded_by and asserted_by kept distinct",
      "Contested claims stay visible instead of being silently overwritten",
      "Crypto-shred forgetting that reaches every derived artifact",
      "Give employees accounts in the companion Cortex Chat app",
      "No telemetry, no external database server, no required container stack",
    ],
    cta: "When regulations change, you update one source and every agent reflects it — and can show the evidence.",
  },
  {
    icon: Users,
    label: "For Communities",
    title: "Turn a community's collective knowledge into shared memory",
    description:
      "DAOs, open-source projects, and member organizations run on knowledge scattered across Discord, forums, docs, and people's heads. Cortex gives your community one accountable graph its members — and their agents — can draw on.",
    points: [
      "Curate contributions into one growing, citable graph",
      "Give members their own accounts in the companion Cortex Chat app",
      "Connectors bring in chat, repositories, drives, and archives",
      "Conflicting accounts stay visible as contested, with both authors",
      "Runs on a laptop or a small server, with zero keys at Tier A",
    ],
    cta: "New members get up to speed from day one, and the knowledge outlasts any single contributor.",
  },
  {
    icon: Code,
    label: "For AI-Native Builders",
    title: "The memory backend you build against once",
    description:
      "You have tried vector stores, RAG pipelines, and agent frameworks — and rebuilt from scratch every time a better model dropped. Memory should persist. Infrastructure should not be the product.",
    points: [
      "Native MCP server with eight composable tools, plus REST under /v1/*",
      "Official TypeScript and zero-dependency Python SDKs",
      "FTS5, vector, and typed graph retrieval in the same process",
      "Framework bridges for LangGraph, CrewAI, Pydantic AI, Vercel AI SDK, OpenAI Agents, and LiteLLM",
      "Tiers A to D upgrade through environment variables, with no re-indexing",
      "Your graph is one file, independent of whichever framework you run today",
    ],
    cta: "When the next agent framework drops next month — and it will — you connect the existing file to it in an afternoon.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function Audience() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Who It&apos;s For
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            One platform,
            <br />
            <span className="text-muted-foreground">every institution</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            Whether you&apos;re building agent infrastructure, running a company,
            or curating a community&apos;s shared knowledge, Cortex meets you
            where you are.
          </p>
        </div>

        {/* Audience Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {audiences.map((audience) => (
            <motion.div
              key={audience.label}
              className="bg-background p-8 md:p-10 group"
              variants={itemVariants}
            >
              {/* Icon + Label */}
              <div className="mb-8">
                <audience.icon
                  className="h-6 w-6 text-accent mb-4"
                  strokeWidth={1.5}
                />
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  {audience.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mb-4">
                {audience.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8">
                {audience.description}
              </p>

              {/* Points */}
              <ul className="space-y-3 mb-8">
                {audience.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Closing statement */}
              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  {audience.cta}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
