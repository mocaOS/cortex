"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { RotateCcw, Eraser, Dices } from "lucide-react";

const failureModes = [
  {
    icon: RotateCcw,
    title: "Where did we leave off?",
    description:
      "A new conversation should not mean starting over. Your agent can pick up the notes, decisions, and open questions from last time.",
  },
  {
    icon: Eraser,
    title: "Where did that detail come from?",
    description:
      "Every answer can point back to the passage it used and the person who recorded it, so you can check it for yourself.",
  },
  {
    icon: Dices,
    title: "What changed since then?",
    description:
      "When two sources disagree, both accounts stay visible. Record a correction and your agent can use it next time.",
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
        <div className="max-w-5xl mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Where memory matters
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            <span className="block text-balance">Your agent knows the world.</span>
            <span className="block text-balance text-accent">
              What does it know about your work?
            </span>
          </h2>
          <p className="max-w-3xl text-muted-foreground text-lg leading-relaxed">
            Institutions forget in ordinary ways: people leave, projects end, tools
            change. Agents can make that forgetting harder to notice, because they
            answer fluently without the record. We built Cortex to keep the record
            within reach.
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
            <span className="text-accent font-semibold">Accountable memory means the source and author stay attached, and disagreement stays visible.</span>{" "}
            Cortex gives your agents one place to read, write, and reason over
            what your institution has learned.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
