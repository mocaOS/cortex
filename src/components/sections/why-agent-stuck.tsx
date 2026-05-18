"use client";

import * as React from "react";
import { motion } from "framer-motion";

export function WhyAgentStuck() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-8 h-px bg-accent" />
            Why your agent is stuck
          </span>
          <motion.p
            className="text-xl md:text-2xl text-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Your agent has the world&apos;s knowledge and none of yours. Without a
            shared graph, every tool call starts from zero, every conversation
            forgets the last one, and every retrieval is a coin flip on a vector
            DB you didn&apos;t want to run.
          </motion.p>
        </div>
      </div>
    </section>
  );
}