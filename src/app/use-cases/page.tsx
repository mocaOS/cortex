"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useCases } from "@/data/use-cases";
import { ButtonLink } from "@/components/ui/button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function UseCasesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              Use Cases
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              What unlocks when Cortex
              <br />
              <span className="text-muted-foreground">knows your organization</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Every department has knowledge that should compound but doesn&apos;t.
              See how teams are turning scattered expertise into a shared
              intelligence layer.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Use Case Deep Dives */}
      {useCases.map((useCase, index) => (
        <section
          key={useCase.id}
          id={useCase.id}
          className={`border-b border-border ${
            index % 2 === 1 ? "bg-muted" : ""
          }`}
        >
          <div className="section-container py-20 md:py-28">
            <motion.div
              className="grid lg:grid-cols-2 gap-12 lg:gap-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              {/* Content */}
              <motion.div variants={itemVariants}>
                {/* Icon */}
                <div className="mb-6">
                  <useCase.icon
                    className="h-8 w-8 md:h-10 md:w-10 text-accent"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h2 className="text-display-sm text-foreground mb-2">
                  {useCase.title}
                </h2>
                <p className="text-lg text-accent mb-6">{useCase.subtitle}</p>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {useCase.description}
                </p>

                {/* Benefits */}
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  {useCase.benefits.map((benefit, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Example Query/Response */}
              <motion.div variants={itemVariants}>
                <div className="border border-border bg-background">
                  <div className="p-6 border-b border-border">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                      Example Query
                    </h3>
                    <p className="text-foreground font-medium">
                      "{useCase.example.query}"
                    </p>
                  </div>
                  <div className="p-6 bg-muted">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                      Cortex Response
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {useCase.example.response}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6">
            What will you build?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Join the waitlist to get early access and build your own knowledge
            infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="/#waitlist"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Join Waitlist
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://library.moca.qwellco.de/"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Try Demo
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
