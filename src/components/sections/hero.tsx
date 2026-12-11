"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <Image
        src="/background_01.jpg"
        alt="Abstract Cortex visual representing a knowledge graph memory layer for AI agents"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center -z-10 select-none pointer-events-none"
      />
      {/* Readability overlays — keep the left-aligned copy legible on any frame */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/60" />

      <div className="section-container py-20 md:py-28 lg:py-40">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.span
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-8 h-px bg-accent" />
            Open Source &middot; Institutional Memory &middot; Apache-2.0
          </motion.span>

          {/* Headline */}
          <motion.h1
            className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            Institutional memory for{" "}
            <span className="text-accent">the agentic era.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-5 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Cortex is the open-source institutional memory layer for AI agents
            &mdash; a living, accountable{" "}
            <span className="text-accent font-medium">knowledge graph</span> that
            any agent, in any framework, can read, write, and reason over.
          </motion.p>

          {/* Quickstart callout */}
          <motion.p
            className="text-base md:text-lg text-muted-foreground max-w-3xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            One process, one SQLite file, two commands:{" "}
            <span className="font-mono text-foreground">npx @mocaos/cortex init</span>{" "}
            and{" "}
            <span className="font-mono text-foreground">npx @mocaos/cortex serve</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ButtonLink href="https://github.com/mocaOS/cortex-app" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
              Get Cortex on GitHub
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink href="/ask" variant="ghost" size="lg">
              Ask Cortex
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
