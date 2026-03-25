"use client";

import * as React from "react";
import { motion } from "framer-motion";

const flywheelSteps = [
  {
    label: "More knowledge ingested",
    detail: "Documents, apps, and integrations feed the graph continuously",
  },
  {
    label: "Richer knowledge graph",
    detail:
      "Entity relationships, community clusters, and cross-document connections compound",
  },
  {
    label: "Better agent answers",
    detail:
      "Agents give answers grounded in your organization, not the internet",
  },
  {
    label: "More teams adopt Cortex",
    detail:
      "Value spreads as every team sees agents that actually know their world",
  },
  {
    label: "More integrations connected",
    detail: "Apps and pipelines pull in knowledge from every channel",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4 },
  },
};

export function Flywheel() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Header */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              The Flywheel
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              Knowledge that
              <br />
              <span className="text-muted-foreground">compounds over time</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              The graph accumulates value over time — entity relationships,
              community clusters, deduplication history, cross-document
              connections — that cannot be replicated by switching to a raw
              vector store. The longer you use Cortex, the more your graph
              reflects your specific organizational reality.
            </p>
            <div className="p-6 border border-accent/30 bg-accent/5">
              <p className="text-foreground text-sm leading-relaxed">
                <span className="text-accent font-semibold">First insight</span>{" "}
                — the moment the graph knows enough about your organization that
                an agent gives you an answer you couldn&apos;t have gotten from a
                generic model. That&apos;s the activation event that converts trial
                to retention.
              </p>
            </div>
          </div>

          {/* Right: Flywheel visualization */}
          <motion.div
            className="flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {flywheelSteps.map((step, index) => (
              <motion.div key={index} className="relative" variants={itemVariants}>
                <div className="flex items-start gap-6 py-5">
                  {/* Connector */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-10 h-10 border border-border bg-background flex items-center justify-center">
                      <span className="text-sm font-mono text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {index < flywheelSteps.length - 1 && (
                      <div className="w-px h-full bg-border absolute top-14 left-5" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-4">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground mb-1">
                      {step.label}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Loop indicator */}
            <div className="flex items-center gap-6 pt-2">
              <div className="w-10 flex justify-center shrink-0">
                <div className="w-6 h-6 border border-accent bg-accent/10 rotate-45" />
              </div>
              <p className="text-sm font-mono uppercase tracking-wider text-accent">
                Cycle repeats
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
