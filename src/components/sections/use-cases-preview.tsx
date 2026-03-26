"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { builderUseCases, teamUseCases } from "@/data/use-cases";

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

export function UseCasesPreview() {
  // Show one builder + two team use cases as preview
  const previewCases = [builderUseCases[0], teamUseCases[0], teamUseCases[1]];

  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Use Cases
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            What unlocks when Cortex
            <br />
            <span className="text-muted-foreground">knows your organization</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Every department has knowledge that should compound but doesn&apos;t.
            Cortex turns scattered expertise into a shared intelligence layer
            that every agent in your organization can draw from.
          </p>
        </div>

        {/* Use Case Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {previewCases.map((useCase, index) => (
            <motion.div key={useCase.id} variants={itemVariants}>
              <Link
                href={`/use-cases#${useCase.id}`}
                className="group block border border-border p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full"
              >
                {/* Icon */}
                <div className="mb-6">
                  <useCase.icon
                    className="h-6 w-6 text-accent"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  {useCase.title}
                </h3>

                {/* Subtitle */}
                <p className="text-sm text-muted-foreground mb-4">
                  {useCase.subtitle}
                </p>

                {/* Brief description */}
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {useCase.description}
                </p>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-accent text-sm font-semibold uppercase tracking-wider">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" strokeWidth={1.5} />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/use-cases"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent group"
          >
            <span className="relative">
              See All Use Cases
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-accent transform origin-left transition-transform duration-150 group-hover:scale-x-110" />
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
