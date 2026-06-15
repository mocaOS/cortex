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
          {/* Headline */}
          <motion.h1
            className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            The <span className="text-accent">memory layer</span> your agents are missing.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Cortex is the{" "}
            <span className="text-accent font-medium">memory layer</span> for AI agents
            &mdash; a shared{" "}
            <span className="text-accent font-medium">knowledge graph</span> your agent can
            read, write, and reason over to genuinely understand your product&apos;s world.
            Integrates with any model and harness.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ButtonLink href="https://app.cortex.eco" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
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
