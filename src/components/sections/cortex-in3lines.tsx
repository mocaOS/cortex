"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function PricingForShipping() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-8 h-px bg-accent" />
            Pricing for shipping
          </span>
          <motion.p
            className="text-xl md:text-2xl text-foreground leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-accent font-semibold">Free forever</span> for solo
            builders. Pro at $49 when you ship to users. Business when your users want SSO.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ButtonLink href="/pricing" variant="ghost" size="lg" className="!px-0">
              See full pricing
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
