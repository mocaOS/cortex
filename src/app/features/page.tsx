"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { detailedFeatures } from "@/data/features";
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

export default function FeaturesPage() {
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
              Features
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              The infrastructure behind
              <br />
              <span className="text-muted-foreground">agents that actually know</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Knowledge graphs, hybrid search, and a growing app ecosystem
              &mdash; everything your agents need to reason over what your
              organization actually knows.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Feature Deep Dives */}
      {detailedFeatures.map((feature, index) => (
        <section
          key={feature.id}
          id={feature.id}
          className={`border-b border-border ${
            index % 2 === 1 ? "bg-muted" : ""
          }`}
        >
          <div className="section-container py-20 md:py-28">
            <motion.div
              className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              {/* Content */}
              <motion.div variants={itemVariants}>
                {/* Icon */}
                <div className="mb-6">
                  <feature.icon
                    className="h-8 w-8 md:h-10 md:w-10 text-accent"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h2 className="text-display-sm text-foreground mb-2">
                  {feature.title}
                </h2>
                <p className="text-lg text-accent mb-6">{feature.subtitle}</p>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {feature.description}
                </p>

                {/* Capabilities */}
                <ul className="space-y-3">
                  {feature.capabilities.map((capability, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Metrics */}
              <motion.div variants={itemVariants}>
                <div className="border border-border p-8 bg-background">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-8">
                    Key Metrics
                  </h3>
                  <div className="space-y-8">
                    {feature.metrics.map((metric, i) => (
                      <div key={i}>
                        <div className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-2">
                          {metric.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {metric.label}
                        </div>
                      </div>
                    ))}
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
            Give your agents real memory
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            See Cortex in action with our live demo, or join the waitlist for
            early access to the private beta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://library.moca.qwellco.de/"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Try Demo
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="/#waitlist"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Join Waitlist
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
