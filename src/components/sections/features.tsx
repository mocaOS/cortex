"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { features } from "@/data/features";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Features() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Features
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Everything an institution needs <br /><span className="text-muted-foreground">to be remembered</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From signed evidence and modular tiers to connectors, MCP, SDKs, and
            the workbench, Cortex covers the memory layer end to end &mdash; in
            one process.
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-background p-6 md:p-8 group hover:bg-muted transition-colors duration-150"
              variants={itemVariants}
            >
              {/* Icon */}
              <div className="mb-6">
                <feature.icon
                  className="h-6 w-6 md:h-7 md:w-7 text-accent"
                  strokeWidth={1.5}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold tracking-tight text-foreground mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent group"
          >
            <span className="relative">
              Explore All Features
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-accent transform origin-left transition-transform duration-150 group-hover:scale-x-110" />
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
