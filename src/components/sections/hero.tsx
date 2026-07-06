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
            Knowledge Graph &middot; Agent Memory &middot; Institutional Scale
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
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Cortex turns your organization&apos;s documents into a living{" "}
            <span className="text-accent font-medium">knowledge graph</span> that every
            agent, app, and teammate can read, write, and reason over &mdash; so your
            collective knowledge compounds instead of walking out the door. Works with any
            model and harness.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ButtonLink href="https://app.cortex.eco/register" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
              Register Now
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="http://docs.cortex.eco"
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the docs
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
