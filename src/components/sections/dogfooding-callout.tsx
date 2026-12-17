"use client";

import * as React from "react";
import { motion } from "framer-motion";

export function DogfoodingCallout() {
  return (
    <section className="border-t border-accent/30">
      <div className="section-container">
        <motion.div
          className="py-5 md:py-6 flex flex-col sm:flex-row items-center justify-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <span className="w-2 h-2 bg-accent rounded-full shrink-0 animate-pulse" />
          <p className="text-sm md:text-base font-semibold tracking-tight text-foreground text-center">
            Cortex powers{" "}
            <a
              href="https://museumofcryptoart.com/library"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:text-accent/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              The Library
            </a>
            . Try asking, &ldquo;Which artists shaped the early cryptoart
            movement?&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
