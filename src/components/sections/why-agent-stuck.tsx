"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { RotateCcw, Eraser, Dices } from "lucide-react";

const failureModes = [
  {
    icon: RotateCcw,
    title: "Cold start, every time",
    description:
      "Every tool call begins from zero. Your agent re-derives the same context on each run because nothing it learned last time was written anywhere it can reach again.",
  },
  {
    icon: Eraser,
    title: "No memory between sessions",
    description:
      "Each conversation forgets the last. Decisions, preferences, and hard-won context evaporate the moment the window closes — so your agent never compounds what it knows.",
  },
  {
    icon: Dices,
    title: "Retrieval is a gamble",
    description:
      "Without a typed graph, every lookup is a coin flip on a vector index — close-enough chunks, no record of who asserted what, and no way to show why one claim beat another.",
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

export function WhyAgentStuck() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Why your agent is stuck
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            All the intelligence.
            <br />
            <span className="text-accent">None of your context.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Every agent in your organization has the world&apos;s knowledge and{" "}
            <span className="text-accent font-medium">none of yours</span>. The models are
            brilliant &mdash; they just have no idea who your customers are, what your team
            decided last quarter, or how your product actually works. Without{" "}
            <span className="text-accent font-medium">accountable institutional memory</span>,
            that gap shows up the same three ways, every single time.
          </p>
        </div>

        {/* Failure mode cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {failureModes.map((mode) => (
            <motion.div
              key={mode.title}
              variants={itemVariants}
              className="group border border-border bg-background p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full flex flex-col"
            >
              <mode.icon className="h-6 w-6 text-accent mb-6" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                {mode.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {mode.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bridge to the solution */}
        <motion.div
          className="mt-8 p-6 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-foreground text-sm leading-relaxed">
            <span className="text-accent font-semibold">The fix isn&apos;t a smarter model &mdash; it&apos;s a memory layer.</span>{" "}
            An accountable graph your agents read, write, and reason over, so
            what is learned once stays learned &mdash; with the evidence attached.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
