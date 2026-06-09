"use client";

import * as React from "react";
import { motion } from "framer-motion";

export function DogfoodingCallout() {
  return (
    <section className="border-t border-accent/30">
      <div className="section-container">
        <motion.div
          className="py-5 md:py-6 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <span className="w-2 h-2 bg-accent rounded-full shrink-0 animate-pulse" />
          <p className="text-sm md:text-base font-semibold tracking-tight text-foreground text-center">
            Every agent forgets. Cortex is how <span className="text-accent">your organization remembers</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
