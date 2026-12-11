"use client";

import * as React from "react";
import { MessagesSquare, Bot, Blocks } from "lucide-react";
import { motion } from "framer-motion";

const surfaces = [
  {
    icon: MessagesSquare,
    label: "Bundled UI",
    title: "A workbench, not a black box",
    description:
      "The same process serves a zero-build /ui with a Graph Explorer and a Curator Workbench, so you can inspect nodes, relations, and contested beliefs without writing a query. For teams, the companion Cortex Chat app adds a shared workspace with streaming answers — connected over REST with a scoped key.",
    footnote: "Explore the graph, curate it, or hand it to a team.",
  },
  {
    icon: Bot,
    label: "Personal agents",
    title: "Enrich the agents they already run",
    description:
      "Wire Cortex into Hermes, OpenClaw, Claude Code, OpenCode, or Pi with one command. The native MCP server exposes eight composable tools, and the skill at cortexskills.org teaches any harness how to read, write, and reason over the graph. Every agent draws on the same memory.",
    footnote: "Every connected agent reads and writes the same file.",
  },
  {
    icon: Blocks,
    label: "Customer-facing",
    title: "Embed it in the product you ship",
    description:
      "Put grounded, cited answers inside your own application through the REST API under /v1/* or the official TypeScript and Python SDKs. Scoped keys keep each audience to exactly the knowledge it should see, and the graph stays on your infrastructure.",
    footnote: "Your knowledge graph, inside your product.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

export function ServeEveryone() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            One File &middot; Institutional Scale
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            Set it up once.
            <br />
            <span className="text-accent">Serve everyone.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            A single Cortex instance is shared infrastructure for as many people
            as you need. Inspect it in the bundled workbench, plug it into the
            agents everyone already runs over MCP and REST, or embed it in the
            products you ship to customers &mdash; all reading and writing one
            SQLite file that stays on your infrastructure.
          </p>
        </div>

        {/* Surface Cards */}
        <motion.div
          className="grid lg:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {surfaces.map((surface) => (
            <motion.div
              key={surface.label}
              className="bg-background p-8 md:p-10 flex flex-col"
              variants={itemVariants}
            >
              {/* Icon + Label */}
              <div className="mb-8">
                <surface.icon
                  className="h-6 w-6 text-accent mb-4"
                  strokeWidth={1.5}
                />
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  {surface.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground mb-4">
                {surface.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8 flex-1">
                {surface.description}
              </p>

              {/* Footnote */}
              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  {surface.footnote}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="mt-8 p-6 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-foreground text-sm leading-relaxed">
            <span className="text-accent font-semibold">
              One graph underneath all three.
            </span>{" "}
            Whether someone opens the workbench, fires up their own agent, or is a
            customer inside your product, they are drawing on the same accountable
            graph &mdash; and scoped keys keep every audience to
            exactly what it should see.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
