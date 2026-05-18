"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";

const proofStrip = [
  "One-line MCP install",
  "60+ REST endpoints",
  "Works with every model and framework",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -right-20 top-20 opacity-[0.03] pointer-events-none select-none hidden lg:block">
        <span className="text-[20rem] font-bold tracking-tighter leading-none">
          01
        </span>
      </div>

      <div className="section-container py-20 md:py-28 lg:py-40">
        <div className="max-w-4xl">
          {/* Headline */}
          <motion.h1
            className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            The memory layer your agents are missing.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Cortex is a knowledge graph for AI agents. Drop in an MCP server or
            our SDK and your agent can read, write, and reason over a shared graph
            of your product&apos;s world — across Claude, OpenAI, and open-weight
            models. Free to start. No vector DB to babysit.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ButtonLink href="#signup" variant="secondary" size="lg">
              Start building free
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink href="/docs" variant="ghost" size="lg">
              Read the SDK docs
            </ButtonLink>
          </motion.div>

          {/* Proof strip */}
          <motion.div
            className="flex flex-wrap gap-6 md:gap-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {proofStrip.map((item) => (
              <span
                key={item}
                className="text-sm font-mono text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}