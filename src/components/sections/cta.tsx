"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";

export function CTA() {
  return (
    <section id="get-cortex" className="bg-foreground text-background">
      <div className="section-container py-20 md:py-28 lg:py-40">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <motion.h2
            className="text-display-sm md:text-display text-background mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Put your agents
            <br />
            on the record
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-background/70 mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Apache-2.0, self-hosted, zero telemetry. Initialize a file, serve
            it, and connect the harness your team already runs.
          </motion.p>

          {/* Get Cortex CTA */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ButtonLink
              href="https://github.com/mocaOS/cortex-app" target="_blank" rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Get Cortex on GitHub
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://docs.cortex.eco"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Read the Docs
            </ButtonLink>
          </motion.div>

          {/* Trust indicators */}
          <motion.p
            className="mt-8 text-sm text-background/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            No account. No credit card. No telemetry.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
