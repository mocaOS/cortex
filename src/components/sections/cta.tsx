"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { WaitlistForm } from "@/components/forms/waitlist-form";

export function CTA() {
  return (
    <section id="waitlist" className="bg-foreground text-background">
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
            Give every agent
            <br />
            your organization&apos;s memory
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl text-background/70 mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Join the waitlist for early access. Close the gap between what the
            internet knows and what your organization knows.
          </motion.p>

          {/* Waitlist Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <WaitlistForm variant="inverted" />
          </motion.div>

          {/* Trust indicators */}
          <motion.p
            className="mt-8 text-sm text-background/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            No spam. Unsubscribe anytime. We respect your privacy.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
