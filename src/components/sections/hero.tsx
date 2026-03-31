"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { WaitlistForm } from "@/components/forms/waitlist-form";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative background number */}
      <div className="absolute -right-20 top-20 opacity-[0.03] pointer-events-none select-none hidden lg:block">
        <span className="text-[20rem] font-bold tracking-tighter leading-none">
          01
        </span>
      </div>

      <div className="section-container py-20 md:py-28 lg:py-40">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
              <span className="w-8 h-px bg-accent" />
              Now in Private Beta
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Intelligence is everywhere.
            <br />
            <span className="text-accent">Memory is the moat.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Your competitors are plugging AI into everything. But an AI that
            doesn&apos;t know your business is just a smarter search bar. Cortex is
            the organizational memory layer — it gives every agent in your stack
            genuine understanding of who you are, what you know, and how you
            operate.
          </motion.p>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <ButtonLink href="#waitlist" variant="secondary" size="lg">
              Start free — no credit card required
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
