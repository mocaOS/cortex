"use client";

import * as React from "react";
import { motion } from "framer-motion";

const painPoints = [
  {
    number: "01",
    title: "Knowledge exists but doesn't compound",
    description:
      "Your product docs, engineering postmortems, sales call recordings, compliance policies, and research reports are scattered across Confluence, Notion, Slack, and Google Drive. The knowledge is there. It just never connects.",
  },
  {
    number: "02",
    title: "Every AI has intelligence. None have your memory.",
    description:
      "Today's agents are trained on the internet. They don't know your internal architecture decisions, your brand voice, your customer personas, or the hard-won lessons buried in a document no one has touched since 2022.",
  },
  {
    number: "03",
    title: "Every framework change resets memory",
    description:
      "Every time a new agent framework drops, every time you switch models, every time a team member leaves — institutional knowledge doesn't come with it. You rebuild from scratch, again.",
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

export function Problem() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            The Problem
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            Your organization knows more
            <br />
            <span className="text-muted-foreground">
              than its agents do
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            An agent without organizational memory is a powerful engine with no
            map. It will confidently give wrong answers because it doesn&apos;t know
            your product, your constraints, or your history. Cortex gives every
            agent a map — a living organizational memory built from your documents,
            continuously updated, and accessible from any framework.
          </p>
        </div>

        {/* Pain Points */}
        <motion.div
          className="grid md:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {painPoints.map((point) => (
            <motion.div
              key={point.number}
              className="bg-muted p-6 md:p-8 group"
              variants={itemVariants}
            >
              {/* Number */}
              <div className="mb-6">
                <span className="text-5xl md:text-6xl font-bold tracking-tighter text-border group-hover:text-accent transition-colors duration-150">
                  {point.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold tracking-tight text-foreground mb-3">
                {point.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Resolution statement */}
        <motion.div
          className="mt-12 p-6 md:p-8 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-foreground text-lg leading-relaxed max-w-3xl">
            The difference between a useful agent and a dangerous one
            isn&apos;t model size — it&apos;s{" "}
            <span className="text-accent font-semibold">
              what the agent knows about your world
            </span>
            . Cortex closes the gap between what the internet knows and what
            your organization knows.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
