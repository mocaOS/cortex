"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { apps } from "@/data/apps";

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

export function AppsPreview() {
  // Show first 4 apps
  const previewApps = apps.slice(0, 4);

  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Knowledge Graph
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Every app deepens
            <br />
            <span className="text-accent">
              the knowledge graph
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            The knowledge that matters to your organization doesn&apos;t only live in
            uploaded documents — it lives in every channel where your team thinks,
            talks, and creates. Each app is a new ingest vector: another channel
            through which your organization&apos;s knowledge flows automatically into
            the graph.
          </p>
        </div>

        {/* App Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {previewApps.map((app) => (
            <motion.div key={app.id} variants={itemVariants}>
              <div className="group block border border-border bg-background p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full flex flex-col">
                {/* Header: Icon + Badge */}
                <div className="flex items-start justify-between mb-6">
                  <app.icon
                    className="h-6 w-6 text-accent"
                    strokeWidth={1.5}
                  />
                  <span
                    className={`text-xs font-mono uppercase tracking-wider px-2 py-1 ${
                      app.comingSoon
                        ? "border border-border text-muted-foreground"
                        : app.badge === "Premium"
                          ? "bg-accent/10 text-accent"
                          : "bg-foreground/5 text-muted-foreground"
                    }`}
                  >
                    {app.comingSoon ? "Coming Soon" : app.badge}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                  {app.name}
                </h3>

                {/* Tagline */}
                <p className="text-sm text-muted-foreground mb-4">
                  {app.tagline}
                </p>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1">
                  {app.description}
                </p>

                {/* Category label */}
                <div className="mt-6 pt-4 border-t border-border">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {app.category === "source"
                      ? "Source Integration"
                      : "Workflow Tool"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enterprise Custom Apps Notice */}
        <motion.div
          className="mt-8 p-6 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h4 className="text-lg font-semibold tracking-tight text-foreground mb-1">
                Need something custom?
              </h4>
              <p className="text-muted-foreground text-sm">
                Describe the app you need and we build it for your team,
                tailored to your knowledge graph.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent shrink-0 group"
            >
              <span>Request a Custom App</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/apps"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent group"
          >
            <span className="relative">
              Browse All Apps
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-accent transform origin-left transition-transform duration-150 group-hover:scale-x-110" />
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
